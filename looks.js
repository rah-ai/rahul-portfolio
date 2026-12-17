export const looks=[
 ['Original','Home','#284b93','#f8ead5','polo'],
 ['Analyst','PAISA','#174645','#ffca60','tie'],
 ['Engineer','Harbinger','#ed5a21','#ffe399','hat'],
 ['Architect','CogniFloe','#6946bc','#e4c7ff','phones'],
 ['Prompt DJ','PARINAMA AI','#11796c','#79ffcb','cap'],
 ['Moonwalker','Leadership','#d8e1eb','#489eff','space'],
 ['Graduate','Education','#26243e','#ffbc44','grad'],
 ['Champion','Recognition','#be3132','#ffdc7a','band']
]
const chapters=[0,0,1,2,3,4,5,4,1,3,6,7,0]
let pinned=null
export const current=i=>pinned??chapters[i]
export function pin(n){pinned=n}

const day=looks.map(a=>a.slice())
export function dress(night){
 const hues=['#5cfbff','#bcff48','#ff579c','#a299ff','#47ffee','#f395ff','#ffdd62','#75aaff']
 looks.forEach((look,i)=>{
 const [name,chapter,base,trim,kind]=day[i]
 look.splice(0,5,...(night?['Neon '+name,chapter,['#232c68','#252943','#461b4d','#391e6c'][i%4],hues[i],i?kind:'phones']:day[i]))
 })
}
