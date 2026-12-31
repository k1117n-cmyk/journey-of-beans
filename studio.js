// 体験用の仮評価（中煎り）。酸味、苦味、甘み、コク、香り、余韻の順。
const profiles = {
  mexico:'423343', guatemala:'424344', salvador:'334344', honduras:'334444',
  nicaragua:'334343', costarica:'424344', panama:'523254', jamaica:'224333',
  colombia:'334344', ecuador:'424354', peru:'333343', bolivia:'423354',
  brazil:'234433', yemen:'334454', ethiopia:'514255', kenya:'523355',
  rwanda:'424344', burundi:'423344', tanzania:'423343', india:'234443',
  thailand:'323343', vietnam:'334443', indonesia:'243544', png:'334344', hawaii:'224343'
};
const axes = ['酸味','苦味','甘み','コク','香り','余韻'];
const levels = ['浅煎り','中浅煎り','中煎り','中深煎り','深煎り'];
const heatMethods = ['指定なし','直火式','半熱風式','熱風式','手網焙煎','その他'];
// 工房での比較用に置いた仮の補正値。軸の並びは profiles と共通。
const processes = [
  {name:'指定なし・不明', delta:[0,0,0,0,0,0]},
  {name:'ナチュラル', delta:[-.2,0,.4,.3,.4,.2]},
  {name:'ウォッシュド', delta:[.3,0,0,-.2,0,0]},
  {name:'ダブルウォッシュド', delta:[.4,0,0,-.3,.1,0]},
  {name:'ハニー', delta:[0,0,.3,.2,.1,.1]},
  {name:'パルプドナチュラル', delta:[-.1,0,.3,.2,0,.1]},
  {name:'スマトラ式', delta:[-.3,.1,0,.4,0,.3]},
  {name:'その他', delta:[0,0,0,0,0,0]}
];
const catalog = new Map();
for (const [key, origin] of Object.entries(origins)) {
  origin.farms.forEach((farm, i) => catalog.set(key + '-' + i, {key, origin, farm}));
}

// 最大剰余法で整数の合計を保つ。選択中の豆には最低1%を残す。
function splitUnits(weights, total, min = 0) {
  const available = total - weights.length * min;
  const sum = weights.reduce((a,b) => a+b, 0);
  const raw = weights.map(w => available * w / sum);
  const values = raw.map(n => Math.floor(n) + min);
  const extra = total - values.reduce((a,b) => a+b, 0);
  const order = raw.map((v,i) => ({i, rest:v % 1})).sort((a,b) => b.rest - a.rest);
  order.slice(0, extra).forEach(({i}) => values[i]++);
  return values;
}
function balance(parts, index, value, weights) {
  if (parts.length === 1) { parts[0].ratio = 100; return; }
  const others = parts.filter((_, i) => i !== index);
  parts[index].ratio = Math.min(101 - parts.length, Math.max(1, value));
  const remaining = 100 - parts[index].ratio;
  const basis = weights || others.map(p => p.ratio);
  const ratios = splitUnits(basis, remaining);
  // 0%になる豆には、最大の配合から1%ずつ振り分ける。
  while (ratios.includes(0)) {
    const largest = ratios.indexOf(Math.max(...ratios));
    ratios[largest]--;
    ratios[ratios.indexOf(0)] = 1;
  }
  others.forEach((p,i) => p.ratio = ratios[i]);
}
function predict(parts) {
  return axes.map((_, i) => {
    let total = 0;
    for (const p of parts) {
      const base = Number(profiles[catalog.get(p.id).key][i]);
      const depth = p.roast - 2;
      const delta = [-.7*depth,.75*depth,-.35*Math.abs(depth),.45*depth,-.25*Math.abs(depth),.2*depth];
      const process = processes[p.process] || processes[0];
      total += Math.min(5, Math.max(1, base + delta[i] + process.delta[i])) * p.ratio / 100;
    }
    return Number(total.toFixed(1));
  });
}
function describe(parts, scores) {
  const [main, accent] = [...parts].sort((a,b) => b.ratio-a.ratio);
  const {origin} = catalog.get(main.id);
  const tone = scores[0] > scores[1]+.7 ? '明るい酸味' : scores[1] > scores[0]+.7 ? '香ばしい苦み' : '酸味と苦みのバランス';
  const body = scores[3] >= 3.7 ? '厚みのある' : scores[3] < 3 ? '軽やかな' : 'なめらかな';
  const hint = p => {
    const o = catalog.get(p.id).origin;
    return o.name + '（' + p.ratio + '%）の' + o.taste.split('、')[0];
  };
  const notes = accent && catalog.get(accent.id).origin !== origin
    ? hint(main) + 'に、' + hint(accent) + 'を重ねる配合です。'
    : origin.name + 'の「' + origin.taste + '」が風味の目安です。';
  return notes + tone + 'を感じる、' + body + '口当たりを予想します。';
}
function radar(scores, actual) {
  const dot = (i,r) => [180 + Math.sin(i*Math.PI/3)*r, 145 - Math.cos(i*Math.PI/3)*r];
  const polygon = values => values.map((v,i) => dot(i,v*20).join(',')).join(' ');
  return `<svg class="profile" viewBox="0 0 360 290" role="img" aria-label="風味の予想と試飲評価">
    <g fill="none" stroke="#c4d2c9">
    ${[1,2,3,4,5].map(v=>`<polygon points="${polygon(axes.map(()=>v))}"/>`).join('')}
    ${axes.map((_,i)=>`<path d="M180 145L${dot(i,100)}"/>`).join('')}</g>
    <polygon points="${polygon(scores)}" stroke="#28594a" stroke-width="2.4" fill="#5c957a" fill-opacity=".25"/>
    ${actual.every(Boolean) ? `<polygon points="${polygon(actual)}" stroke="#b45133" stroke-width="2.4" stroke-dasharray="5 3" fill="#e99464" fill-opacity=".12"/>` : ''}
    ${axes.map((name,i)=>{
      const [x,y] = dot(i,127);
      return `<text x="${x}" y="${y-3}" text-anchor="middle" fill="#24443a" font-size="14">${name}<tspan x="${x}" dy="17">${scores[i].toFixed(1)}${actual[i] ? `<tspan fill="#b45133"> / ${actual[i]}</tspan>` : ''}</tspan></text>`;
    }).join('')}</svg>`;
}

function openStudio(params) {
  const el = id => document.getElementById(id);
  document.body.classList.add('in-studio');
  el('studio').hidden = false;
  document.title = 'マイブレンド工房 ｜ 豆の旅路';
  const storageKey = 'journey-of-beans.blend.lab.v1';
  const fields = ['dose','roastDate','machine','duration','goal','impression','titleInput','maker'];
  let parts = [];
  let records = [];
  const today = new Date();
  const date = new Date(today - today.getTimezoneOffset()*60000).toISOString().slice(0,10);
  const message = text => el('result').textContent = text;
  const options = names => names.map((name,i) => `<option value="${i}">${name}</option>`).join('');
  const beanLabel = id => {
    const {origin,farm} = catalog.get(id);
    return origin.name + ' ／ ' + farm.jp;
  };
  el('sample').add(new Option('自由に配合する',''));
  blendPlans.forEach(p=>el('sample').add(new Option(p.name,p.id)));
  el('ratings').innerHTML = axes.map((a,i)=>`<label>${a}<span id="score${i}"></span><select id="actual${i}">
    <option value="">未評価</option>${[1,2,3,4,5].map(n=>`<option>${n}</option>`).join('')}</select></label>`).join('');
  axes.forEach((_,i)=>fields.push('actual'+i));
  el('cupMap').append(el('worldMap'));
  const mapPins = el('markers');
  function drawMap() {
    const keys = [...new Set(parts.map(p=>catalog.get(p.id).key))];
    mapPins.innerHTML = keys.map((k,i)=>{
      const o = origins[k];
      return `<g transform="translate(${o.x} ${o.y})"><path d="M0 0L${o.labelX-o.x} ${o.labelY-o.y}" stroke="#805734"/>
        <circle r="4" fill="#983b29"/><text x="${o.labelX-o.x}" y="${o.labelY-o.y}" dy=".35em" text-anchor="${o.labelX<o.x?'end':'start'}" font-size="16" fill="#233d33" stroke="#fffaf2" stroke-width="4" paint-order="stroke">${o.name}</text></g>`;
    }).join('');
    el('journeyLines').innerHTML = `<polyline class="journey-line" points="${keys.map(k=>origins[k].x+','+origins[k].y).join(' ')}"/>`;
  }
  function showForecast() {
    if (el('result').textContent === 'このブラウザに保存しました。') message('');
    const ready = parts.length > 0;
    const valid = ready && el('dose').value !== '' && el('dose').checkValidity();
    el('record').disabled = el('printCup').disabled = !valid;
    el('souvenir').hidden = !ready;
    el('sum').textContent = ready ? '合計 100%' : '合計 0%';
    const scores = predict(parts);
    axes.forEach((_,i)=>el('score'+i).textContent = ready ? '予想 '+scores[i].toFixed(1) : '—');
    if (!ready) {
      el('radar').innerHTML = '';
      el('forecast').textContent = '配合例か、試したい豆を選んでください。';
      return;
    }
    const grams = valid ? splitUnits(parts.map(p=>p.ratio),Number(el('dose').value)*10) : [];
    const actual = axes.map((_,i)=>Number(el('actual'+i).value));
    const chart = radar(scores, actual);
    el('radar').innerHTML = el('cupRadar').innerHTML = chart;
    const summary = describe(parts,scores);
    el('forecast').textContent = summary;
    el('cupName').textContent = el('titleInput').value.trim() || '私の一杯';
    el('sign').textContent = ['maker','roastDate','machine','duration'].map(id=>el(id).value).filter(Boolean).join('　／　');
    el('formula').replaceChildren();
    parts.forEach((p,i) => {
      const amount = valid ? (grams[i]/10)+'g' : '—';
      el('ratio'+i).value = p.ratio;
      el('amount'+i).textContent = p.ratio+'% ・ '+amount;
      const line = document.createElement('div');
      const settings = [levels[p.roast], p.heat ? heatMethods[p.heat] : '', p.process ? processes[p.process].name : '精製未指定'];
      line.textContent = beanLabel(p.id)+'　'+settings.filter(Boolean).join('・')+'　'+p.ratio+'%（'+amount+'）';
      el('formula').append(line);
    });
    el('prediction').textContent = '風味の予想（仮評価）　'+summary+'　｜　グラフは予想 / 試飲後の順';
    el('before').textContent = el('goal').value ? '目標・焙煎メモ　'+el('goal').value : '';
    el('after').textContent = el('impression').value ? '試飲の感想　'+el('impression').value : '';
  }
  function renderParts() {
    const available = [...catalog.keys()].filter(id=>!parts.some(p=>p.id===id));
    el('candidate').replaceChildren(...available.map(id=>new Option(beanLabel(id),id)));
    el('addCoffee').disabled = !available.length;
    el('portions').innerHTML = parts.map((p,i)=>`<div class="part">
      <div class="part-head"><strong>${beanLabel(p.id)}</strong><button data-drop="${i}" aria-label="${beanLabel(p.id)}を外す">× 外す</button></div>
      <p>${catalog.get(p.id).origin.taste}</p>
      <div class="bean-settings">
        <label>焙煎度<select id="level${i}" aria-label="${beanLabel(p.id)}の焙煎度">${options(levels)}</select></label>
        <label>焙煎方法<select id="heat${i}" aria-label="${beanLabel(p.id)}の焙煎方法">${options(heatMethods)}</select></label>
        <label>精製方法<select id="process${i}" aria-label="${beanLabel(p.id)}の精製方法">${options(processes.map(method=>method.name))}</select></label>
      </div>
      <div class="ratio-line">
        <span>配合</span>
        <input type="range" id="ratio${i}" aria-label="${beanLabel(p.id)}の割合" min="1" max="${101-parts.length}" ${parts.length===1?'disabled':''}>
        <output id="amount${i}"></output>
      </div></div>`).join('');
    parts.forEach((p,i)=>{
      // 以前の記録には焙煎方法・精製方法がないため、未指定で復元する。
      if (!Number.isInteger(p.heat) || !heatMethods[p.heat]) p.heat = 0;
      if (!Number.isInteger(p.process) || !processes[p.process]) p.process = 0;
      for (const [control, field] of [['level','roast'],['heat','heat'],['process','process']]) {
        const select = el(control+i);
        select.value = p[field];
        select.onchange = e => {
          p[field] = Number(e.target.value);
          el('sample').value = '';
          showForecast();
        };
      }
      const slider = el('ratio'+i);
      let basis;
      slider.oninput = e => {
        // ドラッグ開始時の比率を使い、途中の丸め誤差を次の計算に持ち込まない。
        basis ??= parts.filter((_,j)=>i!==j).map(item=>item.ratio);
        balance(parts,i,Number(e.target.value),basis);
        el('sample').value='';
        showForecast();
      };
      slider.onchange = () => { basis = undefined; };
    });
    drawMap();
    showForecast();
  }
  el('addCoffee').onclick = () => {
    const id = el('candidate').value;
    if (!catalog.has(id) || parts.some(p=>p.id===id)) return;
    parts.push({id,ratio:1,roast:2});
    balance(parts,parts.length-1,Math.round(100/parts.length));
    el('sample').value='';
    renderParts();
  };
  el('portions').onclick = e => {
    if (e.target.dataset.drop === undefined) return;
    parts.splice(Number(e.target.dataset.drop),1);
    const ratios = splitUnits(parts.map(p=>p.ratio),100);
    parts.forEach((p,i)=>p.ratio=ratios[i]);
    el('sample').value='';
    renderParts();
  };
  function sample(plan) {
    el('sample').value = plan.id;
    parts = Object.entries(plan.parts).map(([key,ratio])=>({id:key+'-0', ratio, roast:levels.indexOf(plan.roast)}));
    el('titleInput').value = plan.name;
    renderParts();
  }
  el('sample').onchange = () => {
    const plan = blendPlans.find(p=>p.id===el('sample').value);
    if (plan) sample(plan);
  };
  fields.forEach(id=>el(id).oninput = () => {message('');showForecast();});
  function setValues(values) {
    for(const id of fields) el(id).value = values[id] ?? '';
    el('sample').value = '';
  }
  el('fresh').onclick = () => {
    if (!confirm('編集中の内容をクリアしますか？ 保存した記録は残ります。')) return;
    parts=[]; setValues({dose:'20',roastDate:date}); message(''); renderParts();
  };
  function showHistory() {
    el('historyList').replaceChildren(...records.map(({values},i)=>new Option(
      [values.roastDate, values.titleInput || '私の一杯', values.maker].filter(Boolean).join(' ／ '),String(i))));
    el('recall').disabled = !records.length;
  }
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (!Array.isArray(saved)) throw new Error();
    records = saved.filter(r=>r?.values && Array.isArray(r.parts) && r.parts.length &&
      r.parts.every(p=>catalog.has(p.id) && levels[p.roast] && Number.isInteger(p.ratio) && p.ratio>0) &&
      r.parts.reduce((n,p)=>n+p.ratio,0)===100);
  } catch {message('このブラウザでは記録を読み込めません。記念カードは印刷できます。');}
  showHistory();
  el('record').onclick = () => {
    const values = Object.fromEntries(fields.map(id=>[id,el(id).value]));
    const next = [{parts:parts.map(p=>({...p})),values},...records];
    try {
      localStorage.setItem(storageKey,JSON.stringify(next));
      records=next;showHistory();message('このブラウザに保存しました。');
    } catch {message('保存できませんでした。ブラウザの保存設定や空き容量を確認してください。');}
  };
  el('recall').onclick = () => {
    const r=records[el('historyList').value];
    if (!r) return;
    setValues(r.values);parts=r.parts.map(p=>({...p}));renderParts();message('記録を読み込みました。');
  };
  el('printCup').onclick = () => window.print();
  setValues({dose:'20',roastDate:date});
  const plan = blendPlans.find(p=>p.id===params.get('plan'));
  if (plan) sample(plan);
  else {
    const ids = [...new Set((params.get('beans')||'').split(','))].filter(id=>catalog.has(id));
    const ratios = splitUnits(ids.map(()=>1),100,1);
    parts=ids.map((id,i)=>({id,ratio:ratios[i],roast:2}));
    renderParts();
  }
}
