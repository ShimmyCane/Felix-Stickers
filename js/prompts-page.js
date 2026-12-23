/* Settings page: the prompts for drawing new sets, in three versions (high, medium, low).
   The standard text comes from window.FS2_PROMPTS (js/prompts.js, built from planning/prompts).
   Edits are kept on this device under fs2.prompts.v1 as overrides only; export and import use one JSON file. */
(function () {
  'use strict';
  var KEY = 'fs2.prompts.v1', MAX = 12 * 1024;
  var pack = window.FS2_PROMPTS;
  if (!pack || !pack.items) return;
  var $ = function (id) { return document.getElementById(id); };
  var item = 0, tier = 0;

  function read() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function write(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function standard(i, t) { return pack.items[i].tiers[t].text; }
  function current(i, t) {
    var o = read(), k = pack.items[i].id + '.' + pack.items[i].tiers[t].id;
    return typeof o[k] === 'string' ? o[k] : standard(i, t);
  }
  function status(msg) { $('promptStatus').textContent = msg || ''; }

  function seg(box, labels, on, pick) {
    box.textContent = '';
    labels.forEach(function (label, n) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'btn small segBtn' + (n === on ? ' on' : '');
      b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', n === on ? 'true' : 'false');
      b.textContent = label;
      b.onclick = function () { pick(n); };
      box.appendChild(b);
    });
  }

  function render() {
    seg($('promptItems'), pack.items.map(function (x) { return x.title; }), item, function (n) { item = n; render(); });
    seg($('promptTiers'), pack.items[item].tiers.map(function (t) { return t.label; }), tier, function (n) { tier = n; render(); });
    var t = pack.items[item].tiers[tier];
    $('promptNote').textContent = t.note + ' Replace KEY and PART with the set key and part (a or b).';
    $('promptText').value = current(item, tier);
    var edited = current(item, tier) !== standard(item, tier);
    status(edited ? 'Your edited version is kept on this device.' : '');
  }

  function save(text) {
    var o = read(), k = pack.items[item].id + '.' + pack.items[item].tiers[tier].id;
    if (text === standard(item, tier)) delete o[k]; else o[k] = text;
    return write(o);
  }

  function copy() {
    var text = $('promptText').value, ta = $('promptText');
    function done(ok) { status(ok ? 'Copied. Paste it into the tool.' : 'Could not copy here. Select the text and copy it by hand.'); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { fallback(); });
    } else fallback();
    function fallback() {
      ta.focus(); ta.select();
      var ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      done(ok);
    }
  }

  function exportFile() {
    var o = read();
    var out = {
      version: 1,
      exported_at: new Date().toISOString(),
      note: 'Felix Stickers prompts. Edit the text of any tier and send the file back; Import in the settings page loads it.',
      items: pack.items.map(function (x) {
        return {
          id: x.id, title: x.title,
          tiers: x.tiers.map(function (t) {
            var k = x.id + '.' + t.id, edited = typeof o[k] === 'string';
            return { id: t.id, label: t.label, text: edited ? o[k] : t.text, edited: edited };
          })
        };
      })
    };
    var blob = new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = 'felix-stickers-prompts.json';
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 1000);
    status('Exported. Send the file to whoever helps with the prompts.');
  }

  function importFile(file) {
    if (!file) return;
    if (file.size > 256 * 1024) return status('That file is too large to be a prompt file.');
    var r = new FileReader();
    r.onload = function () {
      var data;
      try { data = JSON.parse(r.result); } catch (e) { return status('That file is not valid JSON.'); }
      if (!data || !Array.isArray(data.items)) return status('That file has no prompts in it.');
      var o = read(), changed = 0;
      data.items.forEach(function (di) {
        var mine = pack.items.filter(function (x) { return x.id === di.id; })[0];
        if (!mine || !Array.isArray(di.tiers)) return;
        di.tiers.forEach(function (dt) {
          var t = mine.tiers.filter(function (x) { return x.id === dt.id; })[0];
          if (!t || typeof dt.text !== 'string' || !dt.text.trim() || dt.text.length > MAX) return;
          var k = mine.id + '.' + t.id;
          if (dt.text === t.text) { if (o[k] !== undefined) { delete o[k]; changed++; } }
          else { o[k] = dt.text; changed++; }
        });
      });
      if (!write(o)) return status('This device has no room to save the prompts.');
      render();
      status(changed ? 'Loaded ' + changed + ' prompt' + (changed === 1 ? '' : 's') + '.' : 'Nothing new in that file.');
    };
    r.readAsText(file);
  }

  function close() { $('prompts').hidden = true; }

  function wire() {
    $('btnPrompts').onclick = function () {
      $('drawer').hidden = true; $('prompts').hidden = false; render();
      $('promptText').scrollTop = 0;
    };
    $('btnPromptsClose').onclick = close;
    $('prompts').addEventListener('click', function (e) { if (e.target === this) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('prompts').hidden) close(); });
    $('promptText').addEventListener('input', function () {
      if (save(this.value)) status(this.value === standard(item, tier) ? 'Back to the standard.' : 'Saved on this device.');
      else status('This device has no room to save the prompt.');
    });
    $('btnPromptCopy').onclick = copy;
    $('btnPromptReset').onclick = function () { save(standard(item, tier)); render(); status('Back to the standard for this one.'); };
    $('btnPromptExport').onclick = exportFile;
    $('promptFile').onchange = function () { importFile(this.files && this.files[0]); this.value = ''; };
    $('btnPromptResetAll').onclick = function () {
      if (!window.confirm('Put every prompt back to the standard text? Your edits on this device are removed.')) return;
      write({}); render(); status('Every prompt is back to the standard.');
    };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire); else wire();
})();
