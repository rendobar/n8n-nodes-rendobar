// Code node bodies for "One personalised video for every row in Google Sheets". The n8n template embeds
// this file verbatim and the local test runner evaluates the same file, so the timeline n8n builds is
// the one that was rendered and checked.
//
// A row becomes a vertical compose timeline: a title scene, one scene per fact, and an end card, with a
// music bed under all of it. A fact written "128 | videos rendered" is a stat scene (a big number, a
// label and a bar that fills). A fact without the "|" is a text scene.

// The label, value and closing limits keep each text inside its box on a 1080x1920 frame.
const RECAP_LIMITS = { name: 60, headline: 80, fact: 120, value: 16, label: 40, closing: 40, facts: 6 };
const RECAP_SCENE_SECONDS = 3.5;
const RECAP_TRANSITION_SECONDS = 0.5;

// Pure JS on purpose: n8n Cloud's Code node has no module imports to count on.
function recapHash(text) {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(36);
}

function recapMix(from, to, amount) {
  const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const [a, b] = [rgb(from), rgb(to)];
  return `#${a.map((v, i) => Math.round(v + (b[i] - v) * amount).toString(16).padStart(2, '0')).join('')}`;
}

const recapClean = (value) => String(value ?? '').replace(/\s+/g, ' ').trim();

// Splits the facts cell on ";" or line breaks. "value | label" makes a stat, anything else is text.
function parseRecapFacts(cell) {
  return String(cell ?? '')
    .split(/;|\r?\n/)
    .map(recapClean)
    .filter(Boolean)
    .map((fact) => {
      const bar = fact.indexOf('|');
      if (bar < 1) return { kind: 'text', text: fact };
      const value = recapClean(fact.slice(0, bar));
      const label = recapClean(fact.slice(bar + 1));
      return value && label ? { kind: 'stat', value, label } : { kind: 'text', text: recapClean(fact.replace('|', ' ')) };
    });
}

// Brand settings from the "Your brand" node, with a default for anything blank. A colour that is not
// #RRGGBB would break the gradient maths and the timeline, so it is refused before any credit is spent.
function recapBrand(item) {
  const text = (value, fallback) => recapClean(value) || fallback;
  const brand = {
    background: text(item.background, '#0F172A'),
    accent: text(item.accent, '#34D399'),
    text: text(item.text, '#FFFFFF'),
    font: text(item.font, 'Montserrat'),
    logo_url: recapClean(item.logo_url),
    music_url: recapClean(item.music_url),
    music_volume: item.music_volume,
    scene_seconds: item.scene_seconds,
    narration: item.narration === true || item.narration === 'true',
    captions: item.captions === true || item.captions === 'true',
  };
  const bad = ['background', 'accent', 'text'].find((k) => !/^#[0-9a-fA-F]{6}$/.test(brand[k]));
  return bad ? { ok: false, error: `The ${bad} colour in Your brand must look like #0F172A.` } : { ok: true, brand };
}

// Reads one row and decides what the video says. Returns { ok: false, error } for a row that cannot
// become a video, so the workflow can write the reason back to the sheet instead of spending credit.
function planRecap(row) {
  const name = recapClean(row.name);
  if (!name) return { ok: false, error: 'The name column is empty.' };
  if (name.length > RECAP_LIMITS.name) return { ok: false, error: `The name is longer than ${RECAP_LIMITS.name} characters.` };
  const facts = parseRecapFacts(row.facts);
  if (facts.length === 0) return { ok: false, error: 'The facts column is empty. Write facts such as "128 | videos rendered; 14 | countries".' };
  if (facts.length > RECAP_LIMITS.facts) return { ok: false, error: `${facts.length} facts is more than the ${RECAP_LIMITS.facts} a video can hold.` };
  const long = facts.find((f) => (f.kind === 'stat' ? f.value.length > RECAP_LIMITS.value || f.label.length > RECAP_LIMITS.label : f.text.length > RECAP_LIMITS.fact));
  if (long) {
    return { ok: false, error: long.kind === 'stat' ? `A stat needs a value of at most ${RECAP_LIMITS.value} characters and a label of at most ${RECAP_LIMITS.label}.` : `A fact is longer than ${RECAP_LIMITS.fact} characters.` };
  }
  const headline = recapClean(row.headline) || 'Your year in review';
  const closing = recapClean(row.closing) || `Thank you, ${name}`;
  if (headline.length > RECAP_LIMITS.headline) return { ok: false, error: `The headline is longer than ${RECAP_LIMITS.headline} characters.` };
  if (closing.length > RECAP_LIMITS.closing) return { ok: false, error: `The closing is longer than ${RECAP_LIMITS.closing} characters.` };
  const scenes = [
    { kind: 'title', name, headline, say: `${name}. ${headline}.` },
    ...facts.map((f) => ({ ...f, say: f.kind === 'stat' ? `${f.value} ${f.label}.` : `${f.text.replace(/[.!?]+$/, '')}.` })),
    { kind: 'end', closing, say: `${closing.replace(/[.!?]+$/, '')}.` },
  ];
  return { ok: true, name, scenes, sentences: scenes.map((s) => s.say), attempt: recapClean(row.attempt) };
}

function recapText(text, o) {
  return {
    asset: {
      type: 'text',
      text,
      style: { fontFamily: o.font, fontSize: o.size, fontWeight: o.weight ?? 800, color: o.color, align: 'center', ...(o.background ? { background: o.background } : {}), animate: { type: o.animate ?? 'slideUp', duration: o.animateSeconds ?? 0.7 } },
    },
    transform: { size: { width: o.width ?? '86%', height: o.height ?? '20%' }, position: { x: '50%', y: o.y } },
    ...(o.start ? { start: o.start } : {}),
  };
}

function recapBar(brand, y, widthPct, color, grow) {
  const size = (width) => ({ width: `${width}%`, height: '0.7%' });
  return {
    asset: { type: 'shape', shape: 'rectangle', color, radius: 1 },
    transform: {
      anchor: 'topLeft',
      position: { x: `${(100 - widthPct) / 2}%`, y },
      size: grow ? [{ time: 0.3, value: size(0), easing: 'easeOutCubic' }, { time: 1.6, value: size(widthPct) }] : size(widthPct),
    },
  };
}

// brand: { background, accent, text, font, logo_url, music_url, music_volume, narration, captions, scene_seconds }
function buildRecapTimeline(plan, brand, audioUrls) {
  const narrated = brand.narration === true && Array.isArray(audioUrls) && audioUrls.length === plan.scenes.length;
  const seconds = Number(brand.scene_seconds) > 0 ? Number(brand.scene_seconds) : RECAP_SCENE_SECONDS;
  const font = brand.font || 'Montserrat';
  const wash = [brand.background, recapMix(brand.background, brand.accent, 0.22)];

  const scenes = plan.scenes.map((scene, i) => {
    const o = { font, color: brand.text };
    const clips = [{ asset: { type: 'shape', shape: 'rectangle', color: wash, gradient: 'vertical' } }];

    if (scene.kind === 'title') {
      clips.push(recapText(scene.headline.toUpperCase(), { ...o, size: 46, weight: 700, color: brand.accent, y: '34%', height: '10%', animate: 'fade' }));
      clips.push(recapText(scene.name, { ...o, size: scene.name.length > 22 ? 96 : 128, y: '47%', height: '26%', start: 0.25 }));
      clips.push(recapBar(brand, '62%', 22, brand.accent, true));
    } else if (scene.kind === 'stat') {
      const size = Math.max(110, Math.min(260, Math.round(900 / (scene.value.length * 0.68))));
      clips.push(recapText(scene.value, { ...o, size, color: brand.accent, y: '40%', height: '24%' }));
      clips.push(recapText(scene.label, { ...o, size: 62, weight: 600, y: '56%', height: '14%', animate: 'fade', animateSeconds: 0.6, start: 0.4 }));
      clips.push(recapBar(brand, '70%', 80, `${brand.text}33`, false));
      clips.push(recapBar(brand, '70%', 80, brand.accent, true));
    } else if (scene.kind === 'text') {
      clips.push(recapText(scene.text, { ...o, size: 84, y: '46%', height: '40%' }));
      clips.push(recapBar(brand, '70%', 22, brand.accent, true));
    } else {
      if (brand.logo_url) {
        clips.push({ asset: { type: 'image', src: brand.logo_url }, transform: { size: { width: '34%' }, position: { x: '50%', y: '30%' } } });
      }
      clips.push(recapText(scene.closing, { ...o, size: 100, y: '52%', height: '28%' }));
      clips.push(recapBar(brand, '68%', 22, brand.accent, true));
    }

    if (narrated) {
      clips.push({ asset: { type: 'audio', src: audioUrls[i] } });
      // A narrated scene is as long as its voice. This invisible clip keeps a short sentence from
      // cutting the scene shorter than its animation.
      clips.push({ asset: { type: 'shape', shape: 'rectangle', color: '#00000000' }, length: seconds });
      if (brand.captions === true) {
        // A text clip has no length of its own, so the caption stays for the whole scene, however long the voice is.
        clips.push(recapText(scene.say, { ...o, size: 46, weight: 700, y: '84%', height: '12%', animate: 'fade', animateSeconds: 0.5, start: 0.2, background: '#000000A0' }));
      }
    }

    return {
      ...(narrated ? {} : { duration: seconds }),
      ...(i === 0 ? {} : { transition: { transition: 'crossfade', duration: RECAP_TRANSITION_SECONDS } }),
      clips,
    };
  });

  const volume = Number(brand.music_volume) >= 0 && brand.music_volume !== '' && brand.music_volume != null ? Number(brand.music_volume) : narrated ? 0.15 : 0.35;
  const overlays = brand.music_url ? [{ asset: { type: 'audio', src: brand.music_url, volume, fadeIn: 1, fadeOut: 2 } }] : [];
  const params = {
    schemaVersion: 1,
    output: { format: 'mp4', resolution: { width: 1080, height: 1920 }, fps: 30 },
    timeline: { background: brand.background, scenes, ...(overlays.length ? { overlays } : {}) },
  };
  const estimatedSeconds = scenes.length * seconds - (scenes.length - 1) * RECAP_TRANSITION_SECONDS;
  // The hash covers what the row asks for, not the audio files of this run, so a narrated row keeps its key.
  const hash = recapHash(JSON.stringify([plan.scenes, brand.background, brand.accent, brand.text, brand.font, brand.logo_url, brand.music_url, brand.music_volume, brand.scene_seconds, brand.narration === true, brand.captions === true]));
  return { params, estimatedSeconds, hash };
}
