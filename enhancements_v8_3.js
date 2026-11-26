const V8_CONTINENTS=['Afrika','Antarctica','Azië','Europa','Noord-Amerika','Zuid-Amerika','Oceanië','Overig'];
const V8_GEO_MAP={'Europees':'Europa','Aziatisch':'Azië','Amerikaans':'Noord-Amerika','Midden-Oosters':'Azië','Surinaams':'Zuid-Amerika'};
function v8Geo(r){
  if(!r)return;
  let legacy=(r.cuisine||'').split('/').map(x=>x.trim()).filter(Boolean);
  let c=(r.continent||legacy[0]||'').trim(), country=(r.country||legacy[1]||'').trim();
  if(c==='Surinaams'){c='Zuid-Amerika';country=country||'Suriname'}
  c=V8_GEO_MAP[c]||c;
  const countryMap={'Italiaans':'Italië','Belgisch':'België','Nederlands':'Nederland','Mexicaans':'Mexico','Japans':'Japan','Koreaans':'Zuid-Korea','Thais':'Thailand','Indiaas':'Indiaas','Surinaams':'Suriname','Internationaal':'Overig'};
  country=countryMap[country]||country;
  r.continent=c;r.country=country;
}
function v8Values(k){return [...new Set(recipes.map(r=>(r[k]||'').trim()).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'nl'))}
function v8EditorOptions(r){
  recipes.forEach(v8Geo);
  let cats=v8Values('category');if(r?.category&&!cats.includes(r.category))cats.push(r.category);
  $('#category').innerHTML='<option value="">Kies een groepering…</option>'+cats.sort((a,b)=>a.localeCompare(b,'nl')).map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join('');
  let continents=V8_CONTINENTS;
  $('#continentOptions').innerHTML=continents.map(x=>`<option value="${esc(x)}"></option>`).join('');
  let countries=[...new Set([...v8Values('country'),'Overig'])].sort((a,b)=>a.localeCompare(b,'nl'));
  $('#countryOptions').innerHTML=countries.map(x=>`<option value="${esc(x)}"></option>`).join('');
}
const v8OpenEditor=openEditor;
openEditor=function(r){if(r)v8Geo(r);v8EditorOptions(r);v8OpenEditor(r);$('#category').value=r?.category||''};
const v8OpenRecipe=openRecipe;
openRecipe=function(id){v8OpenRecipe(id);$('#wantFromRecipe')?.remove();$('#shopBtn')?.remove()};
// Correct old geography labels immediately, including Suriname.
recipes.forEach(v8Geo);const v8Filters=filters;filters=function(){v8Filters();let sel=$('#filters select[data-k="continent"]');if(sel){let current=sel.value;sel.innerHTML='<option value="">Alle werelddelen</option>'+V8_CONTINENTS.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join('');if(V8_CONTINENTS.includes(current))sel.value=current}};setTimeout(()=>{filters();render()},0);
