"use strict";

const icons = {
  pulse:'<path d="M2 12h5l3-7 4 14 3-7h5"/>',
  home:'<path d="m3 10 9-7 9 7v10H3z"/><path d="M9 20v-6h6v6"/>',
  food:'<path d="M4 3v6a3 3 0 0 0 6 0V3M7 3v18M20 3c-3 1-5 5-5 9h5m0-9v18"/>',
  dumbbell:'<path d="M7 8v8m10-8v8M4 9v6m16-6v6M7 12h10M2 12h2m16 0h2"/>',
  chart:'<path d="M3 4v16h18M6 15l4-5 4 3 6-7"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="m10 3-.8 2.4-2 .9-2.4-1-2 3.5 2 1.6v3.2l-2 1.6 2 3.5 2.4-1 2 .9L10 21h4l.8-2.4 2-.9 2.4 1 2-3.5-2-1.6v-3.2l2-1.6-2-3.5-2.4 1-2-.9L14 3z"/>',
  lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4m8-4v4"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',
  flame:'<path d="M12 2c1 6 6 6 7 11 2 5-2 9-7 9s-8-3-7-8c.4-2 1-3 3-5-.2 3 1 4 2 4 2-3 2-6 2-11z"/>',
  drop:'<path d="M12 3c3 5 6 8 6 12a6 6 0 0 1-12 0c0-4 3-7 6-12z"/>',
  leaf:'<path d="M20 4c0 12-6 16-12 13-6-4-1-12 12-13zM4 21l9-10"/>',
  berry:'<circle cx="9" cy="11" r="4"/><circle cx="16" cy="11" r="4"/><circle cx="12.5" cy="17" r="4"/><path d="M12 6c1-3 3-4 5-4"/>',
  apple:'<path d="M12 8c-5-4-10 0-9 5s4 9 7 7c1-.7 3-.7 4 0 3 2 6-2 7-7s-4-9-9-5zm0 0c0-3 2-5 4-6"/>',
  grain:'<path d="M5 20 19 6M8 17C3 17 2 13 3 11c4 0 6 3 5 6zm4-4c-4-1-5-4-4-7 4 1 6 4 4 7zm1 0c0-3 3-5 6-4-1 4-4 5-6 4z"/>',
  scale:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M7 10a5 5 0 0 1 10 0m-5 0 2-3"/>',
  ruler:'<path d="m3 16 13-13 5 5L8 21zM12 7l2 2m-5 1 2 2m-5 1 2 2"/>',
  camera:'<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/>',
  edit:'<path d="m4 16 12-12 4 4L8 20H4zM13 7l4 4"/>',
  bin:'<path d="M4 7h16M9 7V4h6v3m3 0-1 14H7L6 7m4 4v6m4-6v6"/>',
  list:'<path d="M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1"/>'
};

const tabs = [
  ["today","Сегодня","home"], ["food","Питание","food"],
  ["strength","Силовые","dumbbell"], ["cardio","Кардио","pulse"], ["progress","Прогресс","chart"]
];
const metrics = [
  ["kcal","Калории","ккал","flame","--amber"], ["protein","Белок","г","dumbbell","--blue"],
  ["fat","Жиры","г","drop","--purple"], ["veg","Овощи и зелень","г","leaf","--green"],
  ["berries","Ягоды","г","berry","--pink"], ["fruit","Фрукты","г","apple","--amber"],
  ["carbs","Углеводы","г","grain","--blue"]
];
const regions = [
  ["neck","Шея",100,59], ["shoulders","Плечевой пояс",62,82], ["chest","Грудь",100,94],
  ["upperR","Правая верхняя часть руки",45,111], ["upperL","Левая верхняя часть руки",155,111],
  ["forearmR","Правое предплечье",34,156], ["forearmL","Левое предплечье",166,156],
  ["waist","Талия",100,135], ["hips","Ягодицы и бёдра",100,172],
  ["thighR","Правое бедро",80,218], ["thighL","Левое бедро",120,218],
  ["calfR","Правая голень",75,293], ["calfL","Левая голень",125,293]
];
const measureGuides = {
  neck:"Держи ленту ровно вокруг основания шеи.",
  shoulders:"Проведи ленту вокруг обоих плеч по самой широкой линии.",
  chest:"Проведи ленту вокруг груди горизонтально, на обычном выдохе.",
  upperR:"Измеряй самую широкую часть расслабленной руки.",
  upperL:"Измеряй самую широкую часть расслабленной руки.",
  forearmR:"Измеряй по самой широкой части предплечья.",
  forearmL:"Измеряй по самой широкой части предплечья.",
  waist:"Проведи ленту вокруг талии на обычном выдохе, не затягивая её.",
  hips:"Проведи ленту горизонтально по самой широкой части ягодиц.",
  thighR:"Выбери уровень на бедре и измеряй на той же высоте каждый раз.",
  thighL:"Выбери уровень на бедре и измеряй на той же высоте каждый раз.",
  calfR:"Измеряй по самой широкой части голени.",
  calfL:"Измеряй по самой широкой части голени."
};
const views = ["Спереди","Сбоку","Сзади","Другой ракурс"];
const weekdays = ["Пн","Вт","Ср","Чт","Пт","Сб","Вс"];
const main = document.querySelector("#main");
const nav = document.querySelector("#nav");
const dialog = document.querySelector("#dialog");
const dialogBody = document.querySelector("#dialog-body");
const activeDateInput = document.querySelector("#active-date");
const countFormat = new Intl.NumberFormat("ru-RU",{maximumFractionDigits:2});
const shortFormat = new Intl.DateTimeFormat("ru-RU",{day:"numeric",month:"short"});
const fullFormat = new Intl.DateTimeFormat("ru-RU",{day:"numeric",month:"long",year:"numeric"});
const heroFormat = new Intl.DateTimeFormat("ru-RU",{weekday:"long",day:"numeric",month:"long"});
const emptyPlan = () => ({target:null, days:Array(7).fill(null)});
const initialState = () => ({
  goals:{kcal:null,protein:null,fat:null,veg:400,berries:200,fruit:300,carbs:null},
  useCarbs:false, food:{}, plans:{}, cardio:[], strength:[], templates:[], weight:{}, measures:{}, photos:[]
});
let date = dateKey(new Date());
let state = initialState();
let db;
let tab;
let front = true;
let activeRegion = "waist";
let activeExercise = "";
let activeReps = "";
let activeFoodMetric = "kcal";
let compareIds = [];
let objectUrls = new Map();
let toastTimer;
let modalSubmit;
let previousFocus;
let submitting = false;
let activeModalAction = "";
let syncing = false;
let pendingSync = false;
const updates = typeof BroadcastChannel === "function" ? new BroadcastChannel("puls-journal-v1") : null;

function icon(name) {
  return '<span data-icon="' + name + '" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + icons[name] + '</svg></span>';
}
function escapeHTML(value) {
  return String(value ?? "").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");
}
const e = escapeHTML;
const n = value => value == null ? "—" : countFormat.format(value);
const signed = value => (value > 0 ? "+" : "") + n(value);
const uid = () => globalThis.crypto?.randomUUID?.() ?? Date.now().toString(36) + "-" + Math.random().toString(36).slice(2);
const byDate = (a,b) => b.date.localeCompare(a.date);
const range = (list,start,end) => list.filter(entry => entry.date >= start && entry.date <= end);

function dateKey(value) {
  return value.getFullYear().toString().padStart(4,"0") + "-" +
    String(value.getMonth()+1).padStart(2,"0") + "-" + String(value.getDate()).padStart(2,"0");
}
function fromKey(value) { return new Date(value + "T12:00:00"); }
function shift(value,days) {
  const parsed = fromKey(value);
  parsed.setDate(parsed.getDate()+days);
  return dateKey(parsed);
}
function weekStart(value) { return shift(value,-((fromKey(value).getDay()+6)%7)); }
function weekDays(value) { return weekdays.map((_,i) => shift(weekStart(value),i)); }
function fullDate(value) { return fullFormat.format(fromKey(value)); }
function shortDate(value) { return shortFormat.format(fromKey(value)); }
function weekLabel(value) {
  const start = weekStart(value), end = shift(start,6);
  return shortDate(start) + " – " + fullDate(end);
}
function percent(value,target) { return target > 0 ? Math.round((value ?? 0)*100/target) : null; }
function percentLabel(value) { return value == null ? "—" : n(value) + "%"; }
function remainder(value,target,unit) {
  if (!target) return "Задай цель";
  const diff = target-(value ?? 0);
  if (Math.abs(diff) < 0.001) return "Цель достигнута";
  return n(Math.abs(diff)) + " " + unit + (diff > 0 ? " осталось" : " сверх цели");
}
function toast(message) {
  clearTimeout(toastTimer);
  const notice = document.querySelector("#notice");
  notice.textContent = message;
  toastTimer = setTimeout(() => { notice.textContent = ""; },3800);
}
function button(label,action,{key="",symbol="",cls="",type="button",disabled=false}={}) {
  return '<button type="' + type + '" class="button ' + cls + '"' + (action ? ' data-action="' + action + '"' : "") +
    (key ? ' data-key="' + e(key) + '"' : "") + (disabled ? " disabled" : "") + '>' + (symbol ? icon(symbol) : "") + e(label) + '</button>';
}
function iconButton(label,action,symbol,key="") {
  return '<button type="button" class="icon-button" aria-label="' + e(label) + '" title="' + e(label) + '" data-action="' + action + '" data-key="' + e(key) + '">' + icon(symbol) + '</button>';
}
function link(label,target) { return '<a class="button flat" href="#' + target + '">' + e(label) + '</a>'; }
function title(label,symbol,accent="--amber") {
  return '<div class="card-title"><span class="tile" style="--accent:var(' + accent + ')">' + icon(symbol) + '</span><h2>' + e(label) + '</h2></div>';
}
function card(label,symbol,body,actions="",accent="--amber") {
  return '<section class="card"><div class="card-head">' + title(label,symbol,accent) + (actions ? '<div class="actions">' + actions + '</div>' : "") + '</div>' + body + '</section>';
}
function pageTitle(label,description,actions="") {
  return '<div class="page-head"><div><h1>' + e(label) + '</h1><p class="muted">' + e(description) + '</p></div><div class="actions">' + actions + '</div></div>';
}
function empty(message,symbol="list",actions="") {
  return '<div class="empty">' + icon(symbol) + '<p class="hint">' + e(message) + '</p>' + actions + '</div>';
}
function row(label,details,actions="") {
  return '<div class="row"><div><strong>' + e(label) + '</strong>' + (details ? '<small>' + e(details) + '</small>' : "") + '</div><div class="actions">' + actions + '</div></div>';
}
function options(items,selected) {
  return items.map(([value,label]) => '<option value="' + e(value) + '"' + (String(value) === String(selected) ? " selected" : "") + '>' + e(label) + '</option>').join("");
}
function field(label,name,{type="number",value="",min, max,step,required=false,placeholder="",maxLength,extra=""}={}) {
  const attr = (key,val) => val == null ? "" : ' ' + key + '="' + e(val) + '"';
  return '<label class="field">' + e(label) + '<input name="' + name + '" type="' + type + '" value="' + e(value) + '"' +
    attr("min",min) + attr("max",max) + attr("step",step) + attr("maxlength",maxLength) + attr("placeholder",placeholder || null) +
    (required ? " required" : "") + (type === "number" ? ' inputmode="' + (step === 1 ? "numeric" : "decimal") + '"' : "") + ' ' + extra + '></label>';
}
const numberField = (label,name,value,step=.1,min=0,max=20000,required=false) =>
  field(label,name,{value,step,min,max,required});
const dateField = (value) => field("Дата","date",{type:"date",value,min:"1900-01-01",max:"9999-12-31",required:true});
function selectField(label,name,items,value,required=false) {
  return '<label class="field">' + e(label) + '<select name="' + name + '"' + (required ? " required" : "") + '>' + options(items,value) + '</select></label>';
}
function textArea(label,name,value) {
  return '<label class="field">' + e(label) + '<textarea name="' + name + '" rows="2" maxlength="400">' + e(value) + '</textarea></label>';
}
const val = (form,name) => String(form.get(name) ?? "").trim();
const num = (form,name) => val(form,name) === "" ? null : Number(val(form,name));

function openDatabase() {
  return new Promise((resolve,reject) => {
    const request = indexedDB.open("puls-journal",1);
    request.onupgradeneeded = () => request.result.createObjectStore("journal");
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}
function readState() {
  return new Promise((resolve,reject) => {
    const request = db.transaction("journal").objectStore("journal").get("state");
    request.onsuccess = () => resolve(request.result ?? initialState());
    request.onerror = () => reject(request.error);
  });
}
function changeState(change) {
  return new Promise((resolve,reject) => {
    if (!db) return reject(new Error("Браузер не открыл хранилище."));
    let next;
    let failure;
    const tx = db.transaction("journal","readwrite");
    const store = tx.objectStore("journal");
    const read = store.get("state");
    read.onsuccess = () => {
      try {
        next = read.result ?? initialState();
        const replacement = change(next);
        if (replacement) next = replacement;
        store.put(next,"state");
      } catch (error) {
        failure = error;
        tx.abort();
      }
    };
    tx.oncomplete = () => {
      state = next;
      updates?.postMessage("updated");
      resolve();
    };
    tx.onabort = () => reject(failure ?? tx.error ?? new Error("Сохранение прервано."));
  });
}

async function syncState() {
  pendingSync = true;
  if (submitting || syncing || !db) return;
  syncing = true;
  try {
    while (pendingSync && !submitting) {
      pendingSync = false;
      const current = await readState();
      if (submitting) {
        pendingSync = true;
        break;
      }
      state = current;
      render();
    }
  } catch {
    toast("Не удалось обновить записи из другой вкладки.");
  } finally {
    syncing = false;
  }
}

function percentageMeter(value,label) {
  const limited = Math.max(0,Math.min(value ?? 0,100));
  return '<div class="meter" role="meter" aria-label="' + e(label) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' +
    limited + '" aria-valuetext="' + (value == null ? "Цель не задана" : percentLabel(value)) + '"><span style="width:' + limited + '%"></span></div>';
}
function foodMetrics() {
  return metrics.filter(([key]) => key !== "carbs" || state.useCarbs);
}
function nutritionGrid(wide=false) {
  const totals = state.food[date] ?? {};
  return '<div class="metrics' + (wide ? " wide" : "") + '">' + foodMetrics().map(([key,label,unit,symbol,color]) => {
    const actual = totals[key], target = state.goals[key], p = percent(actual,target);
    return '<div class="metric" style="--accent:var(' + color + ')"><div class="metric-top"><span>' + icon(symbol) +
      e(label) + '</span><strong>' + percentLabel(p) + '</strong></div><div class="metric-value">' + n(actual) +
      ' <small>' + (target ? '/ ' + n(target) + ' ' : '') + unit + '</small></div>' + percentageMeter(p,label) +
      '<div class="metric-sub">' + e(remainder(actual,target,unit)) + '</div></div>';
  }).join("") + '</div>';
}
function sumMinutes(entries) { return entries.reduce((sum,item) => sum + item.minutes,0); }
function cardioWeek() {
  const days = weekDays(date);
  const plan = state.plans[days[0]] ?? emptyPlan();
  const entries = range(state.cardio,days[0],days[6]);
  const total = sumMinutes(entries);
  return {days,plan,entries,total,p:percent(total,plan.target)};
}
function cardioOverview() {
  const {days,plan,entries,total,p} = cardioWeek();
  return '<div class="cardio-detail"><div class="ring" style="--pct:' + Math.min(p ?? 0,100) +
    '%"><b>' + percentLabel(p) + '</b></div><div><div class="big-value">' + n(total) +
    ' <small>' + (plan.target ? '/ ' + n(plan.target) + ' ' : '') + 'мин</small></div><p class="hint">' +
    e(remainder(total,plan.target,"мин")) + '</p><p class="hint">' + e(weekLabel(date)) + '</p></div></div><div class="week">' +
    days.map((day,i) => {
      const current = sumMinutes(entries.filter(item => item.date === day));
      const target = plan.days[i];
      return '<button type="button" class="day' + (date === day ? " active" : "") + '" data-action="day" data-key="' + day +
        '" aria-label="' + e(fullDate(day) + ", " + current + " минут" + (target == null ? "" : ", план " + target)) + '"><span>' +
        weekdays[i] + '</span><b>' + (current || target != null ? n(current) : "·") + (target != null ? "/" + n(target) : "") + '</b></button>';
    }).join("") + '</div>';
}
function chart(points,unit,color="--amber",emptyText="Здесь появится график после первой записи.") {
  if (!points.length) return '<div class="chart chart-empty">' + e(emptyText) + '</div>';
  const sorted = [...points].sort((a,b) => a.date.localeCompare(b.date)).slice(-30);
  const values = sorted.map(point => point.value);
  const min = Math.min(...values), max = Math.max(...values);
  const pad = max === min ? Math.max(Math.abs(min)*.05,1) : (max-min)*.16;
  const domainMin = Math.max(0,min-pad), domainMax = max+pad;
  const firstTime = fromKey(sorted[0].date).getTime(), lastTime = fromKey(sorted.at(-1).date).getTime();
  const x = i => firstTime === lastTime ? 250 : 62 + (fromKey(sorted[i].date).getTime()-firstTime)*419/(lastTime-firstTime);
  const y = v => 118 - (v-domainMin)*104/(domainMax-domainMin);
  const guides = [domainMax,(domainMin+domainMax)/2,domainMin].map(value =>
    '<line x1="62" y1="' + y(value) + '" x2="481" y2="' + y(value) + '" stroke="#393a42" stroke-dasharray="3 4"/>' +
    '<text x="0" y="' + (y(value)+4) + '" class="chart-label">' + e(n(value)) + '</text>').join("");
  return '<div class="chart"><svg viewBox="0 0 500 153" role="img" aria-label="' + e("График, " + unit + ". Последнее значение " + n(values.at(-1))) +
    '" style="color:var(' + color + ')">' + guides +
    '<polyline fill="none" stroke="currentColor" stroke-width="2.4" points="' + sorted.map((point,i) => x(i) + "," + y(point.value)).join(" ") + '"/>' +
    sorted.map((point,i) => '<circle cx="' + x(i) + '" cy="' + y(point.value) + '" r="3.5" fill="currentColor"><title>' +
      e(fullDate(point.date) + " · " + n(point.value) + " " + unit) + '</title></circle>').join("") +
    '<text x="' + (sorted.length === 1 ? 250 : 62) + '" text-anchor="' + (sorted.length === 1 ? "middle" : "start") + '" y="146" class="chart-label">' + e(shortDate(sorted[0].date)) + '</text>' +
    (sorted.length === 1 ? "" : '<text x="481" y="146" text-anchor="end" class="chart-label">' + e(shortDate(sorted.at(-1).date)) + '</text>') +
    '</svg></div>';
}
function weightSeries(end) {
  return Object.entries(state.weight).filter(([day]) => !end || day <= end).sort(([a],[b]) => a.localeCompare(b)).map(([date,value]) => ({date,value}));
}
function weeklyWeight(entries) {
  const groups = new Map();
  for (const point of entries) {
    const key = weekStart(point.date);
    const group = groups.get(key) ?? [];
    group.push(point.value);
    groups.set(key,group);
  }
  return [...groups].map(([date,values]) => ({date,value:values.reduce((sum,value) => sum+value,0)/values.length}));
}
function overviewWeek() {
  const start = weekStart(date), end = shift(start,6);
  const strength = range(state.strength,start,end);
  const strengthDays = new Set(strength.map(entry => entry.date)).size;
  const weights = weeklyWeight(weightSeries(end));
  const currentWeight = weights.find(item => item.date === start);
  const previousWeight = weights.find(item => item.date === shift(start,-7));
  const training = strength.length ? n(strengthDays) + " дн. · " + n(strength.reduce((sum,entry) => sum+entry.sets.length,0)) + " подх." : "—";
  const weightText = currentWeight ? n(currentWeight.value) + " кг" + (previousWeight ? " (" + signed(currentWeight.value-previousWeight.value) + " кг)" : "") : "—";
  const allMeasureDays = Object.keys(state.measures).sort().reverse();
  const weekMeasureDays = allMeasureDays.filter(day => day >= start && day <= end);
  const exerciseChanges = [...new Set(strength.map(entry => nameKey(entry.exercise)))].flatMap(key => {
    const latest = strength.filter(entry => nameKey(entry.exercise) === key).sort(byDate)[0];
    const currentSets = strength.filter(entry => entry.date === latest.date && nameKey(entry.exercise) === key).flatMap(entry => entry.sets);
    const current = [...currentSets].sort((a,b) => b.weight-a.weight || b.reps-a.reps)[0];
    const previous = state.strength.filter(entry => entry.date < latest.date && nameKey(entry.exercise) === key &&
      entry.sets.some(set => set.reps === current.reps)).sort(byDate);
    if (!previous.length) return [];
    const pastBest = Math.max(...previous.filter(entry => entry.date === previous[0].date)
      .flatMap(entry => entry.sets.filter(set => set.reps === current.reps).map(set => set.weight)));
    return [row(latest.exercise,signed(current.weight-pastBest) + " кг при " + n(current.reps) + " повт.")];
  });
  const measureChanges = regions.flatMap(([key,label]) => {
    const last = weekMeasureDays.find(day => state.measures[day][key] != null);
    const previous = last && allMeasureDays.find(day => day < last && state.measures[day][key] != null);
    return previous ? [row(label,signed(state.measures[last][key]-state.measures[previous][key]) + " см")] : [];
  });
  const changes = exerciseChanges.length || measureChanges.length ?
    '<details class="space-top"><summary>Изменения к предыдущим записям</summary><div class="list space-top">' +
      [...exerciseChanges,...measureChanges].join("") + '</div></details>' : "";
  return '<div class="list">' + row("Силовые",training) + row("Кардио",n(cardioWeek().total) + " мин") +
    row("Средний вес",weightText) + row("Дни с замерами",weekMeasureDays.length ? n(weekMeasureDays.length) : "—") + '</div>' + changes;
}
function todayPage() {
  const entries = state.strength.filter(item => item.date === date);
  const lastWeight = weightSeries(date).at(-1);
  const label = date === dateKey(new Date()) ? "Сегодня" : "Дневник за день";
  return '<section class="hero"><div class="hero-date">' + e(heroFormat.format(fromKey(date))) + '</div><h1>' + label +
    '</h1><p>Питание, тренировки и динамика тела</p>' + button("Записать питание","edit-food",{symbol:"plus",cls:"primary"}) +
    '</section><div class="grid dashboard-grid"><div class="column">' +
    card("Питание","food",nutritionGrid(true),button("Цели","goals",{symbol:"settings",cls:"flat"})) +
    card("Силовые","dumbbell",entries.length ? strengthList(entries) : empty("На эту дату силовых записей пока нет.","dumbbell"),
      button("Упражнение","edit-strength",{symbol:"plus",cls:"flat"}),"--green") +
    '</div><div class="column">' +
    card("Кардио за неделю","pulse",cardioOverview(),link("Кардио","cardio"),"--blue") +
    card("Динамика веса","scale",'<div class="big-value">' + n(lastWeight?.value) + ' <small>кг</small></div>' +
      chart(weightSeries(date),"кг","--green"),button("Вес","edit-weight",{symbol:"plus",cls:"flat"}),"--green") +
    card("Сводка недели","list",overviewWeek()) + '</div></div>';
}
function foodPage() {
  const items = Object.keys(state.food).sort().reverse();
  const metric = foodMetrics().find(item => item[0] === activeFoodMetric) ?? metrics[0];
  const points = items.filter(day => state.food[day][metric[0]] != null).map(day => ({date:day,value:state.food[day][metric[0]]}));
  const history = items.length ? '<div class="list">' + items.map(day => {
    const details = foodMetrics().filter(([key]) => state.food[day][key] != null).map(([key,label,unit]) =>
      label + " " + n(state.food[day][key]) + " " + unit).join(" · ");
    return row(fullDate(day),details,iconButton("Открыть дату","day","calendar",day) + iconButton("Удалить питание","delete-food","bin",day));
  }).join("") + '</div>' : empty("Введи итоги дня из приложения, где считаешь питание.","food");
  return pageTitle("Питание",fullDate(date),button("Изменить итоги","edit-food",{symbol:"edit",cls:"primary"}) + button("Цели","goals",{symbol:"settings"})) +
    '<div class="column">' + card("Итоги дня","food",nutritionGrid(true)) + '<div class="grid split">' +
    card("Динамика питания","chart",selectField("Показатель","food-metric",foodMetrics().map(([key,label]) => [key,label]),metric[0]) +
      chart(points,metric[2],metric[4])) + card("Дневник питания","calendar",history) + '</div></div>';
}
function cardioPage() {
  const {days,plan,entries} = cardioWeek();
  const list = [...entries].sort(byDate);
  const planned = days.map((day,i) => {
    const done = sumMinutes(entries.filter(item => item.date === day));
    const target = plan.days[i];
    if (target == null && !done) return "";
    return row(weekdays[i] + ", " + shortDate(day),n(done) + " мин" + (target != null ? " / " + n(target) + " мин по плану · " +
      percentLabel(percent(done,target)) : ""),iconButton("Открыть дату","day","calendar",day));
  }).join("");
  return pageTitle("Кардио",weekLabel(date),button("Добавить кардио","edit-cardio",{symbol:"plus",cls:"primary"}) +
    button("План недели","cardio-plan",{symbol:"calendar"})) +
    '<div class="grid split"><div class="column">' + card("Прогресс за неделю","pulse",cardioOverview(),"","--blue") +
    card("План по дням","calendar",planned ? '<div class="list">' + planned + '</div>' : empty("Распредели минуты по дням в плане недели.","calendar"),"","--blue") +
    '</div>' + card("Тренировки за неделю","list",list.length ? '<div class="list">' + list.map(item => row(item.kind + " · " + n(item.minutes) + " мин",
      fullDate(item.date) + (item.note ? " · " + item.note : ""),iconButton("Редактировать кардио","edit-cardio","edit",item.id) +
      iconButton("Удалить кардио","delete-cardio","bin",item.id))).join("") + '</div>' :
      empty("Запиши продолжительность первой тренировки.","pulse"),"","--blue") + '</div>';
}
function setsText(sets) {
  return sets.map(set => n(set.weight) + " кг × " + n(set.reps)).join(" · ");
}
function nameKey(label) { return label.trim().toLocaleLowerCase("ru"); }
function strengthList(entries) {
  return '<div class="list">' + [...entries].sort(byDate).map(entry => row(entry.exercise,
    fullDate(entry.date) + " · " + setsText(entry.sets) + (entry.note ? " · " + entry.note : ""),
    iconButton("Редактировать упражнение","edit-strength","edit",entry.id) + iconButton("Удалить упражнение","delete-strength","bin",entry.id))).join("") + '</div>';
}
function strengthPage() {
  const names = new Map(state.strength.map(entry => [nameKey(entry.exercise),entry.exercise]));
  const key = names.has(activeExercise) ? activeExercise : names.keys().next().value;
  const entries = state.strength.filter(entry => nameKey(entry.exercise) === key);
  const repCounts = [...new Set(entries.flatMap(entry => entry.sets.map(set => set.reps)))].sort((a,b) => a-b);
  const reps = repCounts.includes(Number(activeReps)) ? Number(activeReps) : repCounts[0];
  const bestByDate = new Map();
  for (const entry of entries) {
    const candidates = entry.sets.filter(set => set.reps === reps).map(set => set.weight);
    if (candidates.length) bestByDate.set(entry.date,Math.max(bestByDate.get(entry.date) ?? 0,...candidates));
  }
  const points = [...bestByDate].sort(([a],[b]) => a.localeCompare(b)).map(([date,value]) => ({date,value}));
  const diff = points.length > 1 ? points.at(-1).value - points.at(-2).value : null;
  const history = points.length ? '<div class="form-grid">' +
    selectField("Упражнение","exercise-filter",[...names],key) +
    selectField("Повторения в подходе","reps-filter",repCounts.map(count => [count,n(count)]),reps) +
    '</div><p class="hint space-top">Максимальный вес при ' + n(reps) + ' повт. за день.' +
    (diff == null ? "" : ' Изменение к прошлой записи: ' + signed(diff) + ' кг.') + '</p>' + chart(points,"кг","--green") :
    empty("Запиши подходы, чтобы сравнить рабочий вес при одинаковом числе повторений.","chart");
  const templates = state.templates.length ? '<div class="list">' + state.templates.map(item =>
    row(item.name,item.exercises.map(entry => entry.exercise).join(" · "),button("Применить","use-template",{key:item.id}) +
      iconButton("Удалить шаблон","delete-template","bin",item.id))).join("") + '</div>' :
    empty("Запиши тренировку, затем сохрани упражнения этого дня как шаблон.","list");
  return pageTitle("Силовые",fullDate(date),button("Добавить упражнение","edit-strength",{symbol:"plus",cls:"primary"}) +
    button("Сохранить день как шаблон","make-template",{symbol:"list",disabled:!state.strength.some(entry => entry.date === date)})) +
    '<div class="grid split"><div class="column">' + card("Прогресс упражнения","chart",history,"","--green") +
    card("Шаблоны","list",templates) + '</div>' +
    card("История подходов","dumbbell",state.strength.length ? strengthList(state.strength) :
      empty("Сохрани упражнение, вес и повторения каждого подхода.","dumbbell"),"","--green") + '</div>';
}

function bodyFigure() {
  const bones = '<path d="M92 57v12l-15 7-14-1m45-18v12l15 7 14-1M100 62v88M90 73c-14 3-22 8-22 17-1 16 11 31 26 33M110 73c14 3 22 8 22 17 1 16-11 31-26 33M100 80c-12 0-23 4-28 9m28 0c-12-1-24 3-27 8m27 0c-9 0-19 4-23 8m23 0c-9 0-14 3-17 8m17-33c12 0 23 4 28 9m-28 0c12-1 24 3 27 8m-27 0c9 0 19 4 23 8m-23 0c9 0 14 3 17 8M72 139c-12 9-5 24 10 29l11 12h14l11-12c15-5 22-20 10-29-8-4-17 2-23 10h-10c-6-8-15-14-23-10ZM76 151l10 9m38-9-10 9M65 82l-16 51-8 8-14 43m40-99-11 44m-8 15-17 39m104-101 16 51 8 8 14 43m-40-99 11 44m8 15 17 39M82 170l-7 77 5 10-8 69m18-145-10 66m5 13-9 66m42-156 7 77-5 10 8 69m-18-145 10 66m-5 13 9 66M68 326l-8 15h15l4-13m53-2 8 15h-15l-4-13"/>';
  const skull = '<path d="M84 26a16 17 0 0 1 32 0v15l-7 5-2 9H93l-2-9-7-5z"/>' +
    (front ? '<path d="m88 36 7 3 2-5-7-2zm24 0-7 3-2-5 7-2zM98 45h4m-7 5h10"/>' : '<path d="M100 16v26m-12-8 12 3 12-3"/>');
  const backDetails = front ? "" : '<path d="M69 81q8 20 24 27m38-27q-8 20-24 27"/><path d="M97 68h6m-6 10h6m-6 10h6m-6 10h6m-6 10h6m-6 10h6m-6 10h6m-6 10h6"/>';
  const outline = '<path d="M82 23q0-15 18-16 18 1 18 16l-2 22-8 11 3 10 22 6q14 3 17 18l9 36 2 15 12 32 8 12 2 16-4 4-7-16-2 8-5-2-4-15-17-35-9-34-4 22 7 27 1 40-6 46 2 26-5 42 2 11 11 17-3 6h-22l-5-12 3-11-7-43 1-28-9-42-9 42 1 28-7 43 3 11-5 12H60l-3-6 11-17 2-11-5-42 2-26-6-46 1-40 7-27-4-22-9 34-17 35-4 15-5 2-2-8-7 16-4-4 2-16 8-12 12-32 2-15 9-36q3-15 17-18l22-6 3-10-8-11z" fill="#222630" stroke="#525762" stroke-width="1.25"/>';
  const controls = regions.map(([key,label,x,y]) => '<button class="pin' + (activeRegion === key ? " chosen" : "") +
    '" type="button" style="left:' + (front ? x/2 : (200-x)/2) + '%;top:' + (y/3.7) + '%" data-action="region" data-key="' + key +
    '" aria-label="' + e(label) + '" title="' + e(label) + '"></button>').join("");
  return '<div class="segmented"><button type="button" class="button flat" data-action="model" data-key="front" aria-pressed="' +
    front + '">Спереди</button><button type="button" class="button flat" data-action="model" data-key="back" aria-pressed="' +
    !front + '">Сзади</button></div><div class="model"><svg viewBox="0 0 200 370" aria-label="Схема скелета ' +
    (front ? "спереди" : "сзади") + '" role="img">' + outline + '<g fill="none" stroke="#a9b0ba" stroke-width="2" opacity=".8" stroke-linecap="round" stroke-linejoin="round">' +
    bones + skull + backDetails + '</g></svg>' + controls + '</div>';
}
function photosForComparison() {
  return compareIds.map(id => state.photos.find(item => item.id === id)).filter(Boolean);
}
function photoURL(item) {
  if (!objectUrls.has(item.id)) objectUrls.set(item.id,URL.createObjectURL(item.image));
  return objectUrls.get(item.id);
}
function photoDetails(item) {
  const onDate = state.measures[item.date] ?? {};
  const measurements = regions.filter(([key]) => onDate[key] != null).map(([key,label]) => label + " " + n(onDate[key]) + " см");
  return [state.weight[item.date] != null ? n(state.weight[item.date]) + " кг" : "",...measurements,item.note].filter(Boolean).join(" · ");
}
function comparePhotos() {
  return '<div class="compare">' + photosForComparison().map(item => '<div><img src="' + photoURL(item) +
    '" alt="' + e(item.view + " · " + fullDate(item.date)) + '"><p class="hint">' +
    e(item.view + " · " + fullDate(item.date)) + '</p><p class="hint">' + e(photoDetails(item)) + '</p></div>').join("") + '</div>';
}
function photoGallery() {
  if (!state.photos.length) return empty("Загрузи первое фото. Для сравнения выбери два снимка.","camera");
  return '<div class="photo-grid">' + [...state.photos].sort(byDate).map(item =>
    '<article class="photo-tile"><button type="button" class="photo-open" data-action="view-photo" data-key="' + e(item.id) +
    '" aria-label="' + e("Открыть фото " + fullDate(item.date)) + '"><img src="' + photoURL(item) +
    '" loading="lazy" alt="' + e(item.view + " · " + fullDate(item.date)) + '"></button><strong>' + e(shortDate(item.date)) +
    '</strong><p class="hint">' + e(item.view) + '</p><label class="check"><input type="checkbox" name="compare-photo" value="' + e(item.id) +
    '"' + (compareIds.includes(item.id) ? " checked" : "") + '>Сравнить</label></article>').join("") + '</div>';
}
function progressPage() {
  const points = weightSeries();
  const averages = weeklyWeight(points);
  const latest = points.at(-1);
  const measurePoints = Object.entries(state.measures).filter(([,values]) => values[activeRegion] != null)
    .map(([date,values]) => ({date,value:values[activeRegion]})).sort(byDate);
  const lastMeasure = measurePoints[0];
  const lastDiff = lastMeasure && measurePoints.length > 1 ? lastMeasure.value - measurePoints[1].value : null;
  const precision = '<p class="hint">Нажми на точку, чтобы записать обхват. Левую и правую стороны можно измерять отдельно.</p>';
  const history = points.length ? '<div class="list space-top">' + [...points].reverse().map(point => row(n(point.value) + " кг",
    fullDate(point.date),iconButton("Редактировать вес","edit-weight","edit",point.date) + iconButton("Удалить вес","delete-weight","bin",point.date))).join("") + '</div>' : "";
  const measureHistory = measurePoints.length ? '<div class="list space-top">' + measurePoints.map(point => row(n(point.value) + " см",fullDate(point.date),
    iconButton("Редактировать замер","edit-measure","edit",point.date) + iconButton("Удалить замер","delete-measure","bin",point.date))).join("") + '</div>' : "";
  return pageTitle("Прогресс","Вес, замеры и фотографии",button("Записать вес","edit-weight",{symbol:"plus",cls:"primary"}) +
    button("Добавить фото","add-photo",{symbol:"camera"})) + '<div class="column"><div class="grid split"><div class="column">' +
    card("Вес тела","scale",'<div class="big-value">' + n(latest?.value) + ' <small>кг</small></div>' + chart(points,"кг","--green") +
      (averages.length ? '<p class="hint space-top">Средние значения по неделям</p>' + chart(averages,"кг","--blue") : "") +
      (history ? '<details class="space-top"><summary>История веса</summary>' + history + '</details>' : ""),"","--green") +
    '</div><div class="column">' + card("Замеры тела","ruler",bodyFigure() + precision + '<hr class="rule">' +
      selectField("Область замера","region-select",regions.map(([key,label]) => [key,label]),activeRegion) +
      '<p class="hint space-top">' + e(measureGuides[activeRegion]) + '</p>' +
      '<div class="card-head space-top"><div><div class="big-value">' + n(lastMeasure?.value) + ' <small>см</small></div>' +
      (lastDiff == null ? "" : '<p class="hint">' + signed(lastDiff) + ' см к предыдущему замеру</p>') + '</div>' +
      button("Записать","edit-measure",{symbol:"plus",cls:"primary"}) + '</div>' + chart(measurePoints,"см","--purple") +
      (measureHistory ? '<details class="space-top"><summary>История замеров области</summary>' + measureHistory + '</details>' : ""),"","--purple") +
    '</div></div>' + card("Фото прогресса","camera",photoGallery(),
      button("Сравнить два фото","compare",{disabled:photosForComparison().length !== 2}),"--pink") +
    card("Сводка недели","list",'<p class="hint">' + e(weekLabel(date)) + '</p><div class="space-top">' + overviewWeek() + '</div>') + '</div>';
}

const pages = {today:todayPage,food:foodPage,cardio:cardioPage,strength:strengthPage,progress:progressPage};
function render() {
  const next = Object.hasOwn(pages,location.hash.slice(1)) ? location.hash.slice(1) : "today";
  activeDateInput.value = date;
  nav.innerHTML = tabs.map(([key,label,symbol]) => '<a href="#' + key + '" class="nav-item" title="' +
    label + '"' + (next === key ? ' aria-current="page"' : "") + '>' + icon(symbol) + '<span>' + label + '</span></a>').join("");
  document.querySelector("#breadcrumb").innerHTML = '<span>Дневник &nbsp;/&nbsp; </span><b>' + tabs.find(([key]) => key === next)[1] + '</b>';
  for (const [id,url] of objectUrls) {
    if (!state.photos.some(item => item.id === id)) {
      URL.revokeObjectURL(url);
      objectUrls.delete(id);
    }
  }
  compareIds = compareIds.filter(id => state.photos.some(item => item.id === id));
  main.innerHTML = pages[next]();
  if (tab && tab !== next) window.scrollTo(0,0);
  tab = next;
}

function openDialog(label,body,submit,saveLabel="Сохранить") {
  document.querySelector("#dialog-title").textContent = label;
  dialogBody.innerHTML = submit ? '<form class="stack">' + body +
    '<p class="form-error" role="alert" hidden></p><div class="actions">' +
    button(saveLabel,"",{type:"submit",cls:"primary"}) + button("Отмена","close",{cls:"flat"}) + '</div></form>' : body;
  modalSubmit = submit;
  if (!dialog.open) {
    previousFocus = document.activeElement;
    dialog.showModal();
  }
  const focus = dialogBody.querySelector('input:not([type="checkbox"]), select, button') ?? dialog.querySelector(".dialog-head button");
  focus.focus({preventScroll:true});
}
function finishDialog(message) {
  dialog.close();
  render();
  toast(message);
}
function confirmDelete(label,change) {
  openDialog("Удалить запись?",'<p class="hint">' + e(label) + '</p>',async () => {
    await changeState(change);
    finishDialog("Запись удалена.");
  },"Удалить");
}
function saveFood() {
  const targetDate = date;
  const existing = state.food[targetDate] ?? {};
  openDialog("Итоги питания",'<p class="hint">' + e(fullDate(targetDate)) +
    ' · Перенеси итоги дня из другого приложения. Повторный ввод обновит запись за этот день.</p><div class="form-grid">' +
    foodMetrics().map(([key,label,unit]) => numberField(label + ", " + unit,key,existing[key],key === "kcal" ? 1 : .1)).join("") +
    '</div>',async form => {
      const inputs = Object.fromEntries(foodMetrics().map(([key]) => [key,num(form,key)]));
      await changeState(data => {
        const values = {...data.food[targetDate],...inputs};
        if (Object.values(values).some(value => value != null)) data.food[targetDate] = values;
        else delete data.food[targetDate];
      });
      finishDialog("Питание обновлено.");
    });
}
function saveGoals() {
  openDialog("Суточные цели",'<p class="hint">Укажи цели для расчёта процентов. Пустое поле оставляет показатель без цели.</p><div class="form-grid">' +
    metrics.map(([key,label,unit]) => numberField(label + ", " + unit,key,state.goals[key],key === "kcal" ? 1 : .1,key === "kcal" ? 1 : .1)).join("") +
    '</div><label class="check"><input type="checkbox" name="useCarbs"' + (state.useCarbs ? " checked" : "") + '>Показывать углеводы</label>',async form => {
      await changeState(data => {
        data.goals = Object.fromEntries(metrics.map(([key]) => [key,num(form,key)]));
        data.useCarbs = form.has("useCarbs");
      });
      finishDialog("Цели сохранены.");
    });
}
function saveCardio(key) {
  const item = state.cardio.find(entry => entry.id === key);
  openDialog(item ? "Редактировать кардио" : "Добавить кардио",'<div class="form-grid">' +
    dateField(item?.date ?? date) + numberField("Продолжительность, мин","minutes",item?.minutes,1,1,1440,true) +
    '</div>' + field("Вид кардио","kind",{type:"text",value:item?.kind,required:true,placeholder:"Например, велотренажёр",maxLength:80}) +
    textArea("Заметка","note",item?.note),async form => {
      const entry = {id:item?.id ?? uid(),date:val(form,"date"),minutes:num(form,"minutes"),kind:val(form,"kind"),note:val(form,"note")};
      if (!entry.kind) throw new Error("Укажи вид кардио.");
      await changeState(data => { data.cardio = [...data.cardio.filter(value => value.id !== entry.id),entry]; });
      date = entry.date;
      finishDialog("Кардио записано.");
    });
}
function savePlan() {
  const start = weekStart(date);
  const plan = state.plans[start] ?? emptyPlan();
  openDialog("План кардио",'<p class="hint">' + e(weekLabel(date)) +
    ' · Если оставить недельную цель пустой, она сложится из запланированных минут по дням.</p>' +
    numberField("Цель за неделю, мин","target",plan.target,1,1,10080) + '<div class="form-grid">' +
    weekdays.map((day,i) => numberField(day + ", мин","day" + i,plan.days[i],1,0,1440)).join("") + '</div>',async form => {
      const days = weekdays.map((_,i) => num(form,"day" + i));
      const target = num(form,"target") ?? (days.reduce((sum,value) => sum+(value ?? 0),0) || null);
      await changeState(data => { data.plans[start] = {target,days}; });
      finishDialog("План недели сохранён.");
    });
}
function setRow(set) {
  return '<div class="set-row"><span class="set-number hint"></span>' +
    numberField("Вес, кг","weight",set?.weight,.01,0,5000,true) +
    numberField("Повторения","reps",set?.reps,1,1,1000,true) +
    iconButton("Убрать подход","remove-set","close") + '</div>';
}
function renameSets() {
  const rows = [...dialogBody.querySelectorAll(".set-row")];
  rows.forEach((element,i) => {
    element.querySelector(".set-number").textContent = i + 1;
    element.querySelector('button').disabled = rows.length === 1;
  });
}
function updatePreviousWorkout() {
  const name = dialogBody.querySelector('[name="exercise"]');
  const day = dialogBody.querySelector('[name="date"]');
  if (!name || !day) return;
  const entry = state.strength.filter(item => nameKey(item.exercise) === nameKey(name.value) && item.date < day.value).sort(byDate)[0];
  dialogBody.querySelector("#previous-workout").textContent = entry ?
    "Прошлая тренировка · " + shortDate(entry.date) + " · " + setsText(entry.sets) :
    "Прошлые подходы появятся здесь, когда у упражнения будет история.";
}
function saveStrength(key) {
  const item = state.strength.find(entry => entry.id === key);
  const names = [...new Set(state.strength.map(entry => entry.exercise))];
  openDialog(item ? "Редактировать упражнение" : "Записать упражнение",dateField(item?.date ?? date) +
    field("Упражнение","exercise",{type:"text",value:item?.exercise,required:true,maxLength:80,placeholder:"Например, жим лёжа",extra:'list="known-exercises"'}) +
    '<datalist id="known-exercises">' + options(names.map(name => [name,name])) + '</datalist><p class="hint" id="previous-workout"></p>' +
    '<div class="stack" id="sets">' + (item?.sets ?? [{}]).map(setRow).join("") + '</div><div class="actions">' +
    button("Добавить подход","add-set",{symbol:"plus",cls:"flat"}) + '</div>' + textArea("Заметка","note",item?.note),async form => {
      const weights = form.getAll("weight"), reps = form.getAll("reps");
      const entry = {id:item?.id ?? uid(),date:val(form,"date"),exercise:val(form,"exercise"),
        sets:weights.map((value,i) => ({weight:Number(value),reps:Number(reps[i])})),note:val(form,"note")};
      if (!entry.exercise) throw new Error("Укажи название упражнения.");
      await changeState(data => { data.strength = [...data.strength.filter(value => value.id !== entry.id),entry]; });
      date = entry.date;
      activeExercise = nameKey(entry.exercise);
      finishDialog("Подходы сохранены.");
    });
  renameSets();
  updatePreviousWorkout();
}
function makeTemplate() {
  const day = date;
  const entries = state.strength.filter(item => item.date === day);
  if (!entries.length) return;
  openDialog("Сохранить тренировку как шаблон",'<p class="hint">' +
    e(entries.map(entry => entry.exercise).join(" · ")) + '</p>' +
    field("Название шаблона","name",{type:"text",required:true,maxLength:80,placeholder:"Например, День ног"}),async form => {
      const name = val(form,"name");
      if (!name) throw new Error("Укажи название шаблона.");
      await changeState(data => { data.templates.push({id:uid(),name,exercises:entries.map(({exercise,sets}) => ({exercise,sets}))}); });
      finishDialog("Шаблон сохранён.");
    });
}
function useTemplate(key) {
  const template = state.templates.find(item => item.id === key);
  if (!template) return;
  openDialog("Применить шаблон",'<p class="hint">Будут созданы записи с прежними весами и повторениями. После тренировки их можно уточнить в истории.</p>' +
    dateField(date) + '<p class="hint">' + e(template.exercises.map(entry => entry.exercise).join(" · ")) + '</p>',async form => {
      const day = val(form,"date");
      await changeState(data => {
        if (data.strength.some(item => item.date === day && item.templateId === template.id)) throw new Error("Этот шаблон уже добавлен на выбранную дату.");
        data.strength.push(...template.exercises.map(entry => ({...entry,id:uid(),date:day,note:"",templateId:template.id})));
      });
      date = day;
      finishDialog("Упражнения добавлены.");
    },"Добавить упражнения");
}
function saveWeight(key) {
  const day = key || date;
  openDialog("Вес тела",dateField(day) + numberField("Вес, кг","value",state.weight[day],.01,.01,1000,true),async form => {
    const newDay = val(form,"date");
    await changeState(data => {
      if (newDay !== day && data.weight[newDay] != null) throw new Error("На эту дату уже записан вес. Открой его в истории для исправления.");
      if (key && newDay !== day) delete data.weight[day];
      data.weight[newDay] = num(form,"value");
    });
    date = newDay;
    finishDialog("Вес сохранён.");
  });
}
function saveMeasure(key) {
  const day = key || date, region = activeRegion;
  const label = regions.find(item => item[0] === region)[1];
  openDialog(label,dateField(day) + numberField("Обхват, см","value",state.measures[day]?.[region],.1,.1,1000,true),async form => {
    const newDay = val(form,"date");
    await changeState(data => {
      if (newDay !== day && data.measures[newDay]?.[region] != null) throw new Error("На эту дату уже есть замер этой области.");
      if (key && newDay !== day) removeMeasure(data,day,region);
      data.measures[newDay] ??= {};
      data.measures[newDay][region] = num(form,"value");
    });
    date = newDay;
    finishDialog("Замер сохранён.");
  });
}
function removeMeasure(data,day,region) {
  if (!data.measures[day]) return;
  delete data.measures[day][region];
  if (!Object.keys(data.measures[day]).length) delete data.measures[day];
}

async function preparePhoto(file) {
  if (!file?.size) throw new Error("Выбери файл с фотографией.");
  const source = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = source;
    await img.decode();
    const factor = Math.min(1,1800/Math.max(img.naturalWidth,img.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1,Math.round(img.naturalWidth*factor));
    canvas.height = Math.max(1,Math.round(img.naturalHeight*factor));
    const context = canvas.getContext("2d");
    context.fillStyle = "#181818";
    context.fillRect(0,0,canvas.width,canvas.height);
    context.drawImage(img,0,0,canvas.width,canvas.height);
    const blob = await new Promise(resolve => canvas.toBlob(resolve,"image/jpeg",.88));
    if (!blob) throw new Error("Фотографию не удалось обработать.");
    return blob;
  } catch {
    throw new Error("Файл не удалось открыть как изображение. Попробуй JPEG, PNG или WebP.");
  } finally {
    URL.revokeObjectURL(source);
  }
}
function savePhoto(key) {
  const photo = state.photos.find(item => item.id === key);
  openDialog(photo ? "Данные фото" : "Добавить фото",'<div class="form-grid">' +
    dateField(photo?.date ?? date) + selectField("Ракурс","view",views.map(view => [view,view]),photo?.view ?? views[0]) +
    '</div>' + (photo ? "" : '<label class="field">Фотография<input type="file" name="photo" accept="image/*" required></label>') +
    textArea("Заметка","note",photo?.note),async form => {
      const image = photo?.image ?? await preparePhoto(form.get("photo"));
      const item = {id:photo?.id ?? uid(),date:val(form,"date"),view:val(form,"view"),note:val(form,"note"),image};
      await changeState(data => { data.photos = [...data.photos.filter(value => value.id !== item.id),item]; });
      finishDialog("Фото сохранено.");
    });
}
function viewPhoto(key) {
  const item = state.photos.find(value => value.id === key);
  if (!item) return;
  openDialog(item.view + " · " + shortDate(item.date),'<div class="stack"><img class="photo-view" src="' + photoURL(item) +
    '" alt="' + e(item.view) + '"><p class="hint">' + e(photoDetails(item)) + '</p><div class="actions">' +
    button("Изменить данные","add-photo",{key,symbol:"edit"}) + button("Удалить фото","delete-photo",{key,symbol:"bin",cls:"danger"}) + '</div></div>');
}

function dataURL(blob) {
  return new Promise((resolve,reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}
async function exportBackup() {
  const saved = await readState();
  const photos = await Promise.all(saved.photos.map(async item => ({...item,image:await dataURL(item.image)})));
  const blob = new Blob([JSON.stringify({app:"puls-journal",version:1,data:{...saved,photos}})],{type:"application/json"});
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "puls-backup-" + dateKey(new Date()) + ".json";
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url),2000);
  toast("Резервная копия скачана.");
}
function validBackup(data) {
  const record = value => value && typeof value === "object" && !Array.isArray(value);
  const text = value => typeof value === "string";
  const positive = value => typeof value === "number" && Number.isFinite(value) && value > 0;
  const amount = value => value === 0 || positive(value);
  const day = value => typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) && dateKey(fromKey(value)) === value;
  const table = (value,check) => record(value) && Object.entries(value).every(([key,entry]) => day(key) && check(entry));
  const series = (value,check) => Array.isArray(value) && value.every(item => record(item) && text(item.id) && check(item));
  const sets = input => Array.isArray(input) && input.length > 0 && input.every(set =>
    record(set) && amount(set.weight) && Number.isInteger(set.reps) && set.reps > 0);
  return record(data) && record(data.goals) && metrics.every(([key]) => data.goals[key] === null || positive(data.goals[key])) &&
    typeof data.useCarbs === "boolean" &&
    table(data.food,entry => record(entry) && Object.entries(entry).every(([key,value]) =>
      metrics.some(item => item[0] === key) && (value === null || amount(value)))) &&
    table(data.plans,entry => record(entry) && (entry.target === null || positive(entry.target)) &&
      Array.isArray(entry.days) && entry.days.length === 7 && entry.days.every(value => value === null || amount(value))) &&
    series(data.cardio,item => day(item.date) && positive(item.minutes) && text(item.kind) && text(item.note)) &&
    series(data.strength,item => day(item.date) && text(item.exercise) && sets(item.sets) && text(item.note)) &&
    series(data.templates,item => text(item.name) && Array.isArray(item.exercises) && item.exercises.length > 0 &&
      item.exercises.every(entry => record(entry) && text(entry.exercise) && sets(entry.sets))) &&
    table(data.weight,positive) && table(data.measures,entry => record(entry) && Object.entries(entry).every(([key,value]) =>
      regions.some(item => item[0] === key) && positive(value))) &&
    series(data.photos,item => day(item.date) && views.includes(item.view) && text(item.note) &&
      text(item.image) && /^data:image\/jpeg;base64,[a-zA-Z0-9+/]+=*$/.test(item.image));
}
async function decodeBackup(file) {
  if (!file?.size) throw new Error("Выбери файл резервной копии.");
  try {
    const backup = JSON.parse(await file.text());
    if (backup?.app !== "puls-journal" || backup.version !== 1 || !validBackup(backup.data)) throw new Error();
    const photos = backup.data.photos.map(item => {
      const binary = atob(item.image.split(",")[1]);
      const bytes = Uint8Array.from(binary,char => char.charCodeAt(0));
      if (bytes[0] !== 255 || bytes[1] !== 216 || bytes[2] !== 255) throw new Error();
      return {...item,image:new Blob([bytes],{type:"image/jpeg"})};
    });
    return {...backup.data,photos};
  } catch {
    throw new Error("Файл повреждён или создан другой версией приложения.");
  }
}
function settingsDialog() {
  openDialog("Настройки",'<div class="stack"><p class="hint">Записи и фотографии хранятся в этом браузере. Резервная копия включает все данные и подходит для переноса на другое устройство.</p>' +
    '<div class="actions">' + button("Цели питания","goals",{symbol:"settings"}) + button("Скачать копию","export-backup") +
    button("Восстановить из копии","import-backup") + '</div></div>');
}
function importBackup() {
  openDialog("Восстановить из копии",'<p class="hint">Копия заменит записи, фотографии и цели, которые сейчас хранятся в этом браузере.</p>' +
    '<label class="field">Файл резервной копии<input type="file" name="backup" accept=".json,application/json" required></label>' +
    '<label class="check"><input type="checkbox" name="replace" required>Подтверждаю замену данных</label>',async form => {
      const data = await decodeBackup(form.get("backup"));
      await changeState(() => data);
      for (const url of objectUrls.values()) URL.revokeObjectURL(url);
      objectUrls.clear();
      compareIds = [];
      finishDialog("Резервная копия восстановлена.");
    },"Восстановить");
}

function deleteEntry(collection,key) {
  const item = state[collection].find(value => value.id === key);
  if (!item) return;
  confirmDelete(item.exercise ?? item.kind ?? item.name ?? item.view, data => {
    data[collection] = data[collection].filter(value => value.id !== key);
  });
}

const actions = {
  settings:settingsDialog, goals:saveGoals, "edit-food":saveFood, "edit-cardio":saveCardio,
  "cardio-plan":savePlan, "edit-strength":saveStrength, "make-template":makeTemplate,
  "use-template":useTemplate, "edit-weight":saveWeight, "edit-measure":saveMeasure,
  "add-photo":savePhoto, "view-photo":viewPhoto, "import-backup":importBackup,
  "export-backup":async () => {
    try { await exportBackup(); }
    catch { toast("Не удалось скачать резервную копию."); }
  },
  close:() => dialog.close(),
  day:key => { date = key; render(); },
  model:key => {
    front = key === "front";
    render();
    main.querySelector('[data-action="model"][data-key="' + key + '"]')?.focus({preventScroll:true});
  },
  region:key => {
    activeRegion = key;
    render();
    saveMeasure("");
    previousFocus = main.querySelector('[data-action="region"][data-key="' + key + '"]');
  },
  compare:() => {
    if (photosForComparison().length === 2) openDialog("Сравнение фото",comparePhotos());
  },
  "add-set":() => {
    dialogBody.querySelector("#sets").insertAdjacentHTML("beforeend",setRow());
    renameSets();
    dialogBody.querySelector(".set-row:last-child input").focus();
  },
  "remove-set":(_key,button) => {
    button.closest(".set-row").remove();
    renameSets();
    dialogBody.querySelector('[data-action="add-set"]').focus();
  },
  "delete-food":key => confirmDelete(fullDate(key),data => { delete data.food[key]; }),
  "delete-cardio":key => deleteEntry("cardio",key),
  "delete-strength":key => deleteEntry("strength",key),
  "delete-template":key => deleteEntry("templates",key),
  "delete-photo":key => deleteEntry("photos",key),
  "delete-weight":key => confirmDelete(fullDate(key),data => { delete data.weight[key]; }),
  "delete-measure":key => {
    const region = activeRegion;
    confirmDelete(fullDate(key),data => removeMeasure(data,key,region));
  }
};

function focusByName(name) {
  main.querySelector('[name="' + name + '"]')?.focus({preventScroll:true});
}
const changeActions = {
  "food-metric":element => { activeFoodMetric = element.value; render(); focusByName(element.name); },
  "region-select":element => { activeRegion = element.value; render(); focusByName(element.name); },
  "exercise-filter":element => { activeExercise = element.value; activeReps = ""; render(); focusByName(element.name); },
  "reps-filter":element => { activeReps = element.value; render(); focusByName(element.name); },
  "compare-photo":element => {
    compareIds = element.checked ? [...compareIds,element.value].slice(-2) : compareIds.filter(id => id !== element.value);
    for (const checkbox of main.querySelectorAll('[name="compare-photo"]')) checkbox.checked = compareIds.includes(checkbox.value);
    main.querySelector('[data-action="compare"]').disabled = compareIds.length !== 2;
  }
};

document.addEventListener("click",event => {
  const button = event.target.closest("button[data-action]");
  const action = button?.dataset.action;
  if (!action || submitting || !Object.hasOwn(actions,action)) return;
  const alreadyOpen = dialog.open;
  actions[action](button.dataset.key ?? "",button);
  if (!alreadyOpen && dialog.open) activeModalAction = action;
});
document.addEventListener("change",event => {
  const element = event.target;
  if (element === activeDateInput && element.validity.valid && element.value) {
    date = element.value;
    render();
  } else if (Object.hasOwn(changeActions,element.name)) {
    changeActions[element.name](element);
  }
});
dialog.addEventListener("input",event => {
  if (event.target.name === "exercise" || event.target.name === "date") updatePreviousWorkout();
});
dialog.addEventListener("cancel",event => {
  if (submitting) event.preventDefault();
});
dialog.addEventListener("close",() => {
  if (dialog.open) return;
  if (previousFocus?.isConnected) previousFocus.focus({preventScroll:true});
  else if (activeModalAction) main.querySelector('[data-action="' + activeModalAction + '"]')?.focus({preventScroll:true});
  activeModalAction = "";
});
dialog.addEventListener("submit",async event => {
  event.preventDefault();
  if (!modalSubmit || submitting) return;
  const form = event.target;
  const errorLabel = form.querySelector(".form-error");
  const submitButton = form.querySelector('[type="submit"]');
  errorLabel.hidden = true;
  submitting = true;
  submitButton.disabled = true;
  try {
    await modalSubmit(new FormData(form));
  } catch (error) {
    errorLabel.textContent = error.name === "QuotaExceededError" ?
      "Хранилище браузера заполнено. Освободи место или загрузи фото меньшего размера." :
      error.message || "Не удалось сохранить запись.";
    errorLabel.hidden = false;
  } finally {
    submitButton.disabled = false;
    submitting = false;
    if (pendingSync) void syncState();
  }
});
window.addEventListener("hashchange",render);
updates?.addEventListener("message",syncState);
for (const node of document.querySelectorAll("[data-icon]")) {
  if (icons[node.dataset.icon]) node.outerHTML = icon(node.dataset.icon);
}
async function start() {
  try {
    db = await openDatabase();
    state = await readState();
  } catch {
    toast("Не удалось открыть хранилище. Проверь доступ к данным браузера.");
  }
  render();
}
void start();
