// Node-only integration smoke test. Run: node --test tests/i18n.test.js.
// Minimal DOM fixture parses the actual entry HTML and executes its actual script tags.
// It tests localization and game state, not CSS layout or browser rendering.
const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const source = name => fs.readFileSync(path.join(root, name), 'utf8');
const { translate, KEY } = require('../i18n.js');
const SAVE_KEY = 'glouton_donjon_characters';

function fixture(storage = new Map(), blockLanguageStorage = false) {
  let observer = null;
  let pending = false;
  function changed() { if (observer) pending = true; }
  class Text {
    constructor(value, parent) { this.nodeType = 3; this.parentElement = parent; this.raw = value; }
    get nodeValue() { return this.raw; }
    set nodeValue(value) { this.raw = value; changed(); }
    get textContent() { return this.raw; }
  }
  class Element {
    constructor(tag, attrs = {}) {
      this.nodeType = 1; this.tag = tag; this.attrs = attrs; this.childNodes = [];
      this.parentElement = null; this.style = {}; this.value = ''; this.disabled = 'disabled' in attrs;
      this.offsetWidth = 1000; this.offsetHeight = 600; this.events = {};
      this.dataset = Object.fromEntries(Object.entries(attrs).filter(([k]) => k.startsWith('data-')).map(([k,v]) => [k.slice(5),v]));
      this.classList = {
        contains: name => this.className.split(/\s+/).includes(name),
        add: name => { if (!this.classList.contains(name)) this.className += ' ' + name; },
        remove: name => { this.className = this.className.split(/\s+/).filter(x=>x!==name).join(' '); },
        toggle: (name, force) => { if (force ?? !this.classList.contains(name)) this.classList.add(name); else this.classList.remove(name); }
      };
    }
    get id() { return this.attrs.id || ''; }
    get className() { return this.attrs.class || ''; } set className(value) { this.attrs.class = value; }
    get title() { return this.getAttribute('title'); } set title(value) { this.setAttribute('title', value); }
    get alt() { return this.getAttribute('alt'); } set alt(value) { this.setAttribute('alt', value); }
    getAttribute(key) { return this.attrs[key] ?? null; }
    setAttribute(key, value) { this.attrs[key] = String(value); changed(); }
    appendChild(child) { child.parentElement = this; this.childNodes.push(child); changed(); return child; }
    get textContent() { return this.childNodes.map(n => n.textContent).join(''); }
    set textContent(value) { this.childNodes = [new Text(String(value), this)]; changed(); }
    set innerHTML(value) { this.childNodes = []; parse(value, this); changed(); }
    matches(selector) {
      if (selector.startsWith('#')) return this.id === selector.slice(1);
      if (selector.startsWith('.')) return this.classList.contains(selector.slice(1));
      if (selector === '[data-i18n-ignore]') return this.getAttribute('data-i18n-ignore') !== null;
      if (selector === 'button[data-language]') return this.tag === 'button' && 'data-language' in this.attrs;
      return this.tag === selector;
    }
    closest(selectors) {
      for (let p = this; p; p = p.parentElement) if (selectors.split(',').some(s=>p.matches(s))) return p;
      return null;
    }
    querySelectorAll(selector) {
      const parts = selector.split(' ');
      const all = [];
      const walk = e => { for (const n of e.childNodes) if (n.nodeType === 1) {
        if (n.matches(parts.at(-1)) && (parts.length === 1 || n.parentElement.closest(parts[0]))) all.push(n);
        walk(n);
      } }; walk(this); return all;
    }
    querySelector(selector) { return this.querySelectorAll(selector)[0] || null; }
    addEventListener(type, cb) { (this.events[type] ||= []).push(cb); }
    fire(type) { if (type !== 'click' || !this.disabled) {
      this.events[type]?.forEach(cb => cb({target:this}));
      this['on'+type]?.({target:this});
    } flush(); }
  }
  function parse(html, parent) {
    const stack = [parent];
    for (const token of html.match(/<(?:(?:[^>"']|"[^"]*"|'[^']*'))*>|[^<]+/g) || []) {
      if (/^<!--|^<!/.test(token)) continue;
      if (/^<\//.test(token)) { if (stack.length > 1) stack.pop(); continue; }
      if (token.startsWith('<')) {
        const match = token.match(/^<([a-zA-Z0-9-]+)([\s\S]*?)\/?\s*>$/);
        if (!match) continue;
        const tag = match[1]; const attrs = {};
        for (const a of match[2].matchAll(/([\w-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g))
          attrs[a[1]] = a[2] ?? a[3] ?? a[4] ?? '';
        const el = stack.at(-1).appendChild(new Element(tag, attrs));
        if (!['meta','link','input','img','br','hr'].includes(tag) && !token.endsWith('/>')) stack.push(el);
      } else stack.at(-1).appendChild(new Text(token, stack.at(-1)));
    }
  }
  const doc = new Element('document');
  parse(source('index.html'), doc);
  doc.documentElement = doc.querySelector('html');
  doc.title = doc.querySelector('title').textContent;
  doc.getElementById = id => doc.querySelector('#'+id);
  doc.createElement = tag => new Element(tag);
  const localStorage = {
    getItem: key => { if (blockLanguageStorage && key===KEY) throw Error('unavailable'); return storage.get(key) ?? null; },
    setItem: (key,val) => { if (blockLanguageStorage && key===KEY) throw Error('unavailable'); storage.set(key,String(val)); }
  };
  const timeouts = [], intervals = [];
  const sandbox = { document:doc, localStorage, console, Math, Date, crypto: require('node:crypto').webcrypto,
    innerWidth:1200, innerHeight:800, addEventListener(){},
    requestAnimationFrame: () => 1, cancelAnimationFrame(){},
    setTimeout: cb => (timeouts.push(cb), timeouts.length), clearTimeout(){},
    setInterval: cb => (intervals.push(cb), intervals.length), clearInterval(){},
    MutationObserver: class { constructor(cb){this.cb=cb;} observe(){observer=this;} disconnect(){observer=null;pending=false;} }
  };
  sandbox.window = sandbox;
  const context = vm.createContext(sandbox);
  function flush() { while (observer && pending) { pending = false; observer.cb(); } }
  const scripts = [...source('index.html').matchAll(/<script src="([^"]+)"><\/script>/g)].map(m=>m[1]);
  assert.deepEqual(scripts,['script.js','i18n.js']);
  scripts.forEach(file=>vm.runInContext(source(file),context,{filename:file}));
  flush();
  const id = key=>doc.getElementById(key);
  const click = key=>id(key).fire('click');
  const select = (container,locale)=>id(container).querySelectorAll('button[data-language]').find(b=>b.dataset.language===locale).fire('click');
  const run = script=>{const result=vm.runInContext(script,context);flush();return result;};
  return {id,doc,click,select,run,flush,storage,intervals,timeouts};
}

test('dictionary covers static UI, dynamic stats, item names and status messages', () => {
  for (const [fr,en] of [
    ['Créer ton personnage','Create your character'],['Commencer l\'aventure','Start the adventure'],
    ['Dague rouillée','Rusty Dagger'],['Potion d’énergie','Energy Potion'],
    ['Restaure 42 énergie','Restores 42 energy'],['Petit Slime (Niv.2)','Small Slime (Lv.2)'],
    ['+3 FOR au départ','+3 STR at the start'],['Malus : -4 RAP (2 tours)','Debuff: -4 SPD (2 turns)'],
    ['Aucun bonus','No buffs'],['Salles franchies : 5','Rooms cleared: 5']
  ]) { assert.equal(translate(fr,'en'),en); assert.equal(translate(fr,'fr'),fr); }
});
test('launch, creation, changing language and saved state are isolated', () => {
  const app = fixture();
  assert.equal(app.id('language-gate').hidden,false);
  assert.equal(app.id('game-wrapper').inert,true);
  app.select('language-gate','en');
  assert.equal(app.id('language-gate').hidden,true);
  assert.equal(app.doc.documentElement.lang,'en');
  assert.equal(app.id('menu-create-btn').textContent,'Create');
  assert.equal(app.id('menu-empty-text').textContent,'No saved characters.');
  assert.equal(app.id('hero-name').getAttribute('placeholder'),'Enter your nickname');
  app.click('menu-create-btn');
  app.id('hero-name').value='Guerrière';
  app.id('hero-name').fire('input');
  assert.equal(app.id('preview-name').textContent,'Guerrière');
  assert.equal(app.id('preview-class').textContent,'Warrior');
  for(let i=0;i<10;i++) app.id('creation-stat-list').querySelectorAll('button')[1].fire('click');
  app.click('start-btn');
  assert.match(app.id('equipment-list').textContent,/Recruit's Sword/);
  assert.match(app.id('inventory-list').textContent,/Digestive Potion/);
  const before = app.storage.get(SAVE_KEY);
  assert.equal(JSON.parse(before)[0].hero.className,'Guerrière');
  assert.equal(JSON.parse(before)[0].hero.name,'Guerrière');
  assert.ok(JSON.parse(before)[0].hero.inventory.some(item=>item.name==='Potion digestive'));
  app.select('language-switch','fr');
  assert.equal(app.storage.get(SAVE_KEY),before);
  assert.match(app.id('inventory-list').textContent,/Potion digestive/);
  app.select('language-switch','en');
  assert.equal(app.storage.get(SAVE_KEY),before);
  assert.match(app.id('inventory-list').textContent,/Digestive Potion/);
});
test('reload honors selected language, old save data and battle labels', () => {
  const previous = fixture();
  previous.select('language-gate','fr');
  previous.click('menu-create-btn');
  previous.id('hero-name').value='Petit Slime'; previous.id('hero-name').fire('input');
  for(let i=0;i<10;i++) previous.id('creation-stat-list').querySelectorAll('button')[1].fire('click');
  previous.click('start-btn');
  const old = previous.storage.get(SAVE_KEY);
  previous.storage.set(KEY,'en');
  const app = fixture(previous.storage);
  assert.equal(app.id('language-gate').hidden,true);
  assert.equal(app.id('character-list').querySelector('.character-name').textContent,'Petit Slime');
  assert.match(app.id('character-list').textContent,/Warrior — Level 1/);
  assert.equal(app.storage.get(SAVE_KEY),old);
  app.click('menu-play-btn');
  app.click('btn-explore');
  assert.equal(app.run('GAME.inCombat'),true);
  assert.match(app.id('player-battle-name').textContent,/Petit Slime \(Lv\.1\)/);
  assert.doesNotMatch(app.id('enemy-name').textContent,/Niv\./);
  assert.match(app.id('btn-attack').textContent,/Attack/);
  const battleSave=app.storage.get(SAVE_KEY);
  app.select('language-switch','fr');
  assert.match(app.id('player-battle-name').textContent,/Petit Slime \(Niv\.1\)/);
  assert.equal(app.storage.get(SAVE_KEY),battleSave);
});
test('preference storage failure does not block language selection or play', () => {
  const app = fixture(new Map(),true);
  app.select('language-gate','en');
  assert.equal(app.id('language-gate').hidden,true);
  assert.equal(app.id('menu-create-btn').textContent,'Create');
  app.select('language-switch','fr');
  assert.equal(app.id('menu-create-btn').textContent,'Créer');
});

test('modal content and dynamically inserted text translate and restore without resetting state', () => {
  const app = fixture();
  app.select('language-gate','en');
  app.run("showPopup('victory',{xpReward:15,goldReward:7,loot:[{item:{name:'Potion digestive',icon:'🧪'},quantity:2}]})");
  assert.equal(app.id('modal-title').textContent,'Victory');
  assert.match(app.id('modal-text').textContent,/XP earned: 15/);
  assert.match(app.id('modal-text').textContent,/Gold earned: 7/);
  assert.match(app.id('modal-text').textContent,/2x Digestive Potion/);
  const old = app.run('GAME.pendingModalAction');
  app.select('language-switch','fr');
  assert.equal(app.id('modal-title').textContent,'Victoire');
  assert.match(app.id('modal-text').textContent,/EXP gagnée : 15/);
  assert.match(app.id('modal-text').textContent,/Potion digestive/);
  assert.equal(app.run('GAME.pendingModalAction'),old);
  app.select('language-switch','en');
  app.run("showPopup('defeat',{heroName:'Guerrière',room:2,level:1})");
  assert.match(app.id('modal-text').textContent,/^Guerrière became completely full in room 2, level 1\.$/);
});
