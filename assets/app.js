

const parser=markdownit({html:false,breaks:true}).disable('image')
parser.validateLink=url=>/^https?:\/\//i.test(url)
parser.renderer.rules.link_open=(tokens,i,opts,env,self)=>{
 tokens[i].attrSet('target','_blank')
 tokens[i].attrSet('rel','noopener noreferrer')
 return self.renderToken(tokens,i,opts)
}
function markdown(text){return '<div class="md">'+parser.render(text)+'</div>'}
function editor(){
 const field=document.querySelector('#modal textarea')
 field.insertAdjacentHTML('afterend','<details class="editHelp"><summary>Markdown 写法</summary><p><code>## 小标题</code>　<code>**加粗**</code>　<code>*斜体*</code>　<code>`x² + y²`</code><br><code>- 列表项</code>　<code>&gt; 引用</code>　<code>[文献](https://arxiv.org)</code></p></details><div class="preview" hidden><small>实时预览</small><div></div></div>')
 const box=document.querySelector('#modal .preview')
 field.oninput=()=>{box.hidden=!field.value.trim();box.lastElementChild.innerHTML=markdown(field.value)}
}

const $=id=>document.getElementById(id),modal=$('modal'),query=$('query'),types=['全部讨论','工程与应用','基础理论','我的帖子','收藏']
let data=[
['road',1,'局部车流观测下的道路扩建方案评估','交通网络 · 逆问题 · 鲁棒优化','规划新路时，多种出行需求分布都可能解释主干道上的车流量。我感兴趣的是，这些分布可能仍然给出相同的方案排名。\n\n我想直接比较两个方案在各种可能需求下的总出行时间，看看哪些情况下可以省去完整的需求反演。',[
['建立模型','用 `q` 表示各起终点对的出行需求，`xₖ(q)` 表示路网 k 在给定需求下的用户均衡流量。令 k = 0 表示现状，A、B 表示候选方案。M 选取装有传感器的路段，y 是实测流量，ε 是误差上限。**可行需求集合**\n\n> Q = {q ≥ 0 | ‖M x₀(q) − y‖₂ ≤ ε，Σq = D}\n\n其中 `D` 为已知总需求。'],
['可检验的命题','以所有车辆的总出行时间 T 为指标，令 `Δ(q) = Tₐ(q) − Tᵦ(q)`。若 Q 非空且 sup Δ(q) < 0（q ∈ Q），则方案 A 在所有可行需求下都更优。即使需求无法唯一恢复，排名也可能确定。'],
['征集反例','我想找一个小型路网，其中两组需求产生完全相同的传感器读数，却使 Δ 一正一负。先限定每条边的行驶时间为流量的严格递增仿射函数，再尝试用一个新增测点区分这两组需求。']]],
['dual',2,'从双对偶重构出发的统一对偶理论构想','对偶理论 · 范畴论','我一直觉得，向量空间的双对偶和拓扑群的 Pontryagin 对偶有个相似之处。对偶对象像是一组用来观察原对象的探针。我想把可用的探针和它们保留的结构放在同一框架里，寻找从双对偶重建原对象的共同条件。',[['典型例子','有限维向量空间 V 到双对偶 V** 的自然映射是同构。无限维向量空间取代数对偶时，这个映射一般不满。下一步可以比较反身 Banach 空间中的连续对偶。']]],
['heat',1,'基于稀疏测温数据的移动热源轨迹与功率反演','热传导 · 反问题 · 参数辨识','假设材料的热扩散率、初始温度和边界换热条件已知，一个形状已知的热源沿未知轨迹移动，功率也随时间变化。热源远离测点和功率下降都可能导致局部降温。难点在于仅凭少数表面测温点的含噪记录区分这两种效应。',[]],
['mot',2,'上同调理论的统一框架：从曲线的动机分解出发','Grothendieck 的 Motives · 代数几何','以光滑射影曲线为起点，尝试描述它的动机分解。我想比较不同实现函子下各个分量的像，辨认几种上同调理论共享的结构。',[]],
['lang',2,'Langlands 纲领中的椭圆曲线与模形式对应','数论 · 自守形式','我想从有理数域上的一条椭圆曲线和对应的权二新形式开始。逐个比较良约化素数 p 处的点数与新形式的 Fourier 系数，再从这些局部数据出发，讨论伽罗瓦表示与自守表示之间的联系。',[]]]
data.unshift(data.splice(1,1)[0]);let idx=0
try{
 const saved=JSON.parse(localStorage.getItem('orbisForum1'))
 if(Array.isArray(saved))data=saved.map(post=>{
 const seed=data.find(a=>a[0]===post[0])
 if(!seed||post[6])return post
 seed[5].push(...post[5].slice(seed[5].length))
 return seed
 })
}catch{}
function esc(s){let d=document.createElement('div');d.textContent=s;return d.innerHTML}
function save(){try{localStorage.setItem('orbisForum1',JSON.stringify(data))}catch{alert('浏览器限制了本地保存，本次修改仅在当前页面有效。')}render()}

const extras=[
['observable',2,'从状态重建到目标辨识：逆问题的统一视角','逆问题 · 等价关系 · 可辨识性','在交通规划和热源反演中，完整恢复未知状态往往很困难。但实际决策可能只需要状态的一个特征。\n\n## 一个共同的出发点\n设观测映射为 `F`，目标量为 `G`。把产生相同观测的状态归为一类。\n\n> 若 F(x) = F(y) 总能推出 G(x) = G(y)，那么 G 在每个等价类上都是常数。\n\n我想把这一判据扩展到有噪声的情形，用观测误差范围内目标量的最大变化来刻画辨识的稳定性。',[]],
['plasma',1,'稀疏诊断条件下的等离子体团簇轨迹预测','等离子体物理 · 状态估计','边缘等离子体中的团簇在运动过程中会变形甚至分裂。仅追踪亮度峰值，可能把局部增亮误判为整体位移。\n\n我想比较两种预测方式，一种追踪团簇质心，另一种预测整个发光区域的演化。先用连续成像序列模拟间歇采样，再用保留帧检验预测结果。',[]]]
for(const seed of extras)if(!data.some(a=>a[0]===seed[0]))data.push(seed)
const stars=new Set(readLocal('orbisStars',[]))
function readLocal(key,fallback){
 try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}
}
function writeLocal(key,value){
 try{if(value===null)localStorage.removeItem(key);else localStorage.setItem(key,JSON.stringify(value));return true}catch{return false}
}
function draft(form,key){
 const fields=Array.from(form.querySelectorAll('select,input,textarea'))
 const old=readLocal(key,null),status=document.createElement('small')
 status.className='draftState';status.setAttribute('role','status')
 form.querySelector('.pill').before(status)
 if(old){
 fields.forEach((field,i)=>{if(field.type==='checkbox')field.checked=old[i];else field.value=old[i]})
 form.querySelector('textarea').oninput()
 status.textContent='已恢复上次的草稿'
 }
 form.addEventListener('input',()=>{
 const values=fields.map(f=>f.type==='checkbox'?f.checked:f.value)
 const keep=values.slice(1).some(v=>v.trim())
 status.textContent=writeLocal(key,keep?values:null)?(keep?'草稿已保存在本机':''):'无法保存草稿，请检查浏览器存储设置'
 })
}
const pairs=[
 ['dual','mot','用对偶理解曲线的上同调分解'],
 ['mot','lang','从椭圆曲线的上同调走向数论对应'],
 ['road','heat','不同的未知量可以产生相同的观测'],
 ['dual','observable','从可用的观测重建对象'],
 ['road','observable','需求不唯一时，方案排名仍可能确定'],
 ['heat','observable','温度记录能辨识的热源特征'],
 ['plasma','heat','从稀疏传感器记录恢复运动轨迹'],
 ['plasma','observable','从可观测的量推断未来状态']
]
function connect(a){
 const bar=document.createElement('div');bar.className='tools'
 const star=document.createElement('button')
 function paint(){star.textContent=stars.has(a[0])?'★ 已收藏':'☆ 收藏';star.setAttribute('aria-pressed',stars.has(a[0]))}
 star.onclick=()=>{
 if(stars.has(a[0]))stars.delete(a[0]);else stars.add(a[0])
 if(!writeLocal('orbisStars',[...stars]))star.title='仅本次有效'
 paint();render()
 }
 paint();bar.append(star);networkFromPost(a,bar)
 const jump=document.createElement('button');jump.textContent='写回复 ↓'
 jump.onclick=()=>{$('reply').querySelector('textarea').focus();$('reply').scrollIntoView({block:'nearest'})}
 bar.append(jump);$('body').querySelector('h2').after(bar)
 const links=document.createElement('aside')
 links.innerHTML='<h3>相关讨论</h3>'
 for(const [x,y,reason] of pairs){
 if(x!==a[0]&&y!==a[0])continue
 const target=data.find(b=>b[0]===(a[0]===x?y:x));if(!target)continue
 const btn=document.createElement('button')
 btn.innerHTML='<small>'+types[target[1]]+' · '+reason+'</small><br>'+esc(target[2])+'　›'
 btn.onclick=()=>detail(target[0]);links.append(btn)
 }
 if(links.children.length>1)$('reply').after(links)
}
const groups={
 '数学':{'math.CA':'经典分析与常微分方程','math.FA':'泛函分析','math.AP':'偏微分方程','math.SP':'谱理论','math.CT':'范畴论','math.AG':'代数几何','math.NT':'数论','math.RT':'表示论','math.OC':'优化与控制','math.NA':'数值分析'},
 '物理学':{'physics.plasm-ph':'等离子体物理','physics.med-ph':'医学物理','physics.class-ph':'经典物理','quant-ph':'量子物理'},
 '电气工程与系统科学':{'eess.SP':'信号处理','eess.IV':'图像与视频处理','eess.AS':'音频与语音处理','eess.SY':'系统与控制'}
}
const taxonomy=Object.assign({},...Object.values(groups))
const labels={dual:['math.CT','math.FA'],road:['math.OC','eess.SY'],heat:['math.AP','math.NA'],mot:['math.AG'],lang:['math.NT','math.AG'],observable:['math.FA','eess.SY'],plasma:['physics.plasm-ph','eess.SP'],fourierPost:['math.CA','math.SP'],harmPost:['math.RT','math.FA'],wavePost:['math.AP','physics.class-ph'],quantPost:['quant-ph','math.RT'],samplePost:['math.FA','eess.SP'],radarPost:['eess.SP','eess.IV'],mriPost:['physics.med-ph','eess.IV'],musicPost:['eess.AS','eess.SP']}
const tags=a=>labels[a[0]]||a[7]||[]
let category='',opened=new Set(['数学'])
function matches(a,k){
 if(!k)return true
 if(k==='未分类')return !tags(a).length
 return tags(a).some(code=>groups[k]?Object.hasOwn(groups[k],code):code===k)
}
function catalog(){
 const needle=query.value.trim().toLowerCase()
 const base=data.filter(a=>(!idx||(idx===4?stars.has(a[0]):idx===3?a[6]:a[1]===idx))&&[...a.slice(2,5),...tags(a).map(c=>c+' '+taxonomy[c])].join(' ').toLowerCase().includes(needle))
 const root=$('catalog');root.replaceChildren()
 function row(k,label,host){
 const b=document.createElement('button')
 b.className='cat';b.setAttribute('aria-pressed',category===k)
 b.innerHTML='<span>'+label+'</span><small>'+base.filter(a=>matches(a,k)).length+'</small>'
 b.onclick=()=>{category=k;render()};host.append(b)
 }
 row('','全部学科',root)
 for(const [name,group] of Object.entries(groups)){
 const d=document.createElement('details'),sum=document.createElement('summary')
 d.open=opened.has(name);sum.textContent=name+'　'+base.filter(a=>matches(a,name)).length
 d.ontoggle=()=>{if(d.isConnected)d.open?opened.add(name):opened.delete(name)}
 d.append(sum);root.append(d)
 row(name,'全部'+name,d)
 for(const [code,text] of Object.entries(group))row(code,text+'<code>'+code+'</code>',d)
 }
 if(data.some(a=>!tags(a).length))row('未分类','未分类',root)
 const filtered=base.filter(a=>matches(a,category))
 $('resultCount').textContent=(taxonomy[category]||category||'全部学科')+'　·　'+filtered.length+' 篇'
 $('clearCat').hidden=!category
 return filtered
}
function chooseTags(f){
 const d=document.createElement('details');d.className='choose'
 const sum=document.createElement('summary');d.append(sum)
 const picked=new Set(readLocal('orbisDraftTags',taxonomy[category]?[category]:[]))
 const update=()=>{sum.textContent=picked.size?'学科分类 · '+[...picked].join(' / '):'选择学科分类（选填，可多选）'}
 update()
 for(const [name,group] of Object.entries(groups)){
 const h=document.createElement('strong');h.textContent=name;d.append(h)
 for(const [code,title] of Object.entries(group)){
 const label=document.createElement('label'),box=document.createElement('input')
 box.type='checkbox';box.checked=picked.has(code)
 box.onchange=()=>{if(box.checked)picked.add(code);else picked.delete(code);update();writeLocal('orbisDraftTags',[...picked])}
 label.append(box,' '+title+' · '+code);d.append(label)
 }}
 f.querySelector('textarea').after(d)
 return picked
}
function showTags(a){
 const div=document.createElement('div');div.className='chips'
 for(const code of tags(a)){
 const b=document.createElement('button');b.textContent=code+' · '+taxonomy[code]
 b.onclick=()=>{modal.close();category=code;opened.add(Object.keys(groups).find(k=>groups[k][code]));filterBy(0,true)}
 div.append(b)
 }
 if(div.children.length)$('body').querySelector('h2').after(div)
}
function filterBy(i,keep=false){idx=i;if(!keep){category='';query.value=''}render();$('browse').scrollIntoView()}
function render(){
$('tabs').innerHTML=types.map((t,i)=>'<button class="'+(i===idx?'active':'')+'" onclick="filterBy('+i+',true)">'+t+'</button>').join('')
$('list').innerHTML=catalog().map(a=>'<button class="item" onclick="detail(\''+a[0]+'\')"><small class="'+(a[1]===2?'theory':'')+'">'+types[a[1]]+'<code>'+tags(a).map(c=>'<span>'+esc(c)+'</span>').join('')+'</code></small><span><b>'+esc(a[2])+'</b><span>'+(stars.has(a[0])?'★ 已收藏 · ':'')+esc(a[3])+(a[5].some(r=>r[0].startsWith('研究进展'))?' · 有研究进展':'')+'</span></span><em>'+(a[5].length?a[5].length+' 条回复':'等你回复')+'　›</em></button>').join('')||(query.value.trim()?'<p style="padding:30px 0">没有匹配的帖子，请试试其他关键词。</p>':idx===4?'<p style="padding:30px 0">在帖子里点「☆ 收藏」，就能在这里找到它。</p>':'<p style="padding:30px 0">这里还没有帖子。 <button class="link" onclick="compose()">发起讨论 ›</button></p>')}
const subjects={
fourier:['傅里叶分析','数学','把函数分解为不同频率的振荡，研究信号在原空间与频率空间中的结构。','fourierPost'],
harm:['调和分析','数学','从圆周上的三角级数出发，研究一般空间上的频率分解、卷积与算子。','harmPost'],
rep:['群表示论','数学','把抽象的对称变换实现为向量空间上的线性变换。','harmPost'],
dual:['对偶理论','数学','利用映射、特征标等对象描述原来的结构，并研究何时可以重建它。','dual'],
wave:['波动方程','物理','研究扰动在空间和时间中的传播、干涉与反射。','wavePost'],
radar:['雷达成像','工程','从电磁回波的传播时延、相位和频移推断目标的位置或运动。','radarPost'],
signal:['信号处理','工程','研究采样、滤波和谱估计怎样影响可提取的信息。','radarPost'],
inverse:['逆问题','数学','从观测反推未知量，关注解的存在性、唯一性和稳定性。','observable'],
quantum:['量子力学','物理','用状态与可观测量描述微观体系。不同表象可以描述同一个态。','quantPost'],
mri:['磁共振成像','医学','通过磁场梯度编码空间信息，再从接收线圈采集的信号重建图像。','mriPost'],
music:['音乐声学','声学','研究声音的产生与传播，以及频谱和听觉感知之间的关系。','musicPost'],
heat:['热传导','物理','扩散会抹平空间中的温度差异，给反推初始状态带来困难。','heat'],
plasma:['等离子体','物理','研究大量带电粒子的集体行为和电磁场之间的相互作用。','plasma'],
geo:['地震成像','地球科学','从地下介质中的波传播记录推断介质结构。','wavePost'],
number:['数论','数学','借助对称性、模形式和表示研究算术对象。','lang'],
geometry:['代数几何','数学','借助代数方程、上同调与几何不变量研究空间。','mot'],
traffic:['交通网络','工程','研究路径选择、出行需求与道路拥堵之间的反馈。','road'],
sampling:['采样理论','数学','研究从离散测量恢复连续信号所需的条件。','samplePost']
}
const edges=[
['fourier','harm','从实直线到一般群','实直线上的复指数是平移群的特征标。调和分析把这种分解推广到其他群，频率的含义也随空间改变。'],
['fourier','wave','把传播分解成振荡','均匀介质中，对空间变量作傅里叶变换，拉普拉斯算子变成乘子 −|k|²。每个波数对应一个独立的简谐振子。'],
['fourier','radar','多普勒频移与径向速度','对相干脉冲序列沿慢时间作离散傅里叶变换，可分离不同的多普勒频率。单基地窄带近似下，频移的绝对值为 2|vᵣ|/λ。'],
['fourier','signal','卷积与滤波','线性时不变系统的输出是输入与冲激响应的卷积。傅里叶变换把卷积变成逐频率相乘。'],
['fourier','mri','从 k 空间重建图像','在理想的单线圈、均匀灵敏度模型下，磁共振信号采样的是物体的空间傅里叶变换。完整笛卡尔采样可用逆离散傅里叶变换重建。'],
['fourier','dual','位置与频率的对偶','实直线上的连续特征标形如 x ↦ exp(iξx)。频率 ξ 参数化了对偶群，傅里叶变换把函数送到这个群上。'],
['fourier','quantum','位置表象与动量表象','对位置波函数作适当归一化的傅里叶变换，并令 p = ℏk，就得到动量表象中的波函数。'],
['fourier','heat','高频衰减与反演','在全空间常系数热方程中，波数 k 的分量按 exp(−κ|k|²t) 衰减。逆推初温会放大高频噪声。'],
['harm','rep','非交换的频率','对紧群，Peter–Weyl 定理给出由不可约酉表示的矩阵系数组成的正交分解。圆周群上的傅里叶级数是其中的特例。'],
['harm','dual','庞特里亚金对偶','局部紧阿贝尔群的连续特征标构成对偶群。对偶群上的积分将经典傅里叶反演推广到这一类群。'],
['harm','number','算术中的频谱','模形式的傅里叶展开把函数的变换性质和算术系数联系起来。Hecke 算子进一步揭示这些系数之间的关系。'],
['rep','number','Langlands 纲领','Langlands 纲领预言多种伽罗瓦侧参数与自守表示之间的对应。数域上的一般情形仍有大量开放问题。'],
['rep','quantum','对称性与角动量','量子态上的旋转对称性可以用 SU(2) 的酉表示描述，不可约表示标记不同的角动量。'],
['geometry','number','有限域上的点数','对良约化素数 p，椭圆曲线的点数决定 Frobenius 迹 p + 1 − #E(𝔽ₚ)，连接了几何与算术。'],
['geometry','dual','上同调的配对','光滑射影复簇的庞加莱对偶把互补次数的有理上同调通过杯积与积分配对。'],
['geometry','rep','几何中的对称作用','群作用在代数簇上时，常可在其上同调上诱导线性表示，让几何结构参与表示的构造。'],
['wave','radar','电磁波的往返传播','在均匀介质中，单基地雷达由回波时延 τ 估计距离 R = cτ/2。因信号往返于目标和天线之间，需除以二。'],
['radar','signal','匹配滤波','把回波与发射波形做互相关，可以定位延迟峰。波形的自相关旁瓣会影响弱目标的辨识。'],
['radar','inverse','从回波恢复散射体','已知发射波形与观测几何，正向模型预测散射回波。成像则从有限孔径的回波估计散射强度。'],
['signal','music','音色与时间窗','短时傅里叶变换展示起音与持续阶段的频谱变化。较长的窗口能分辨近邻频率，却会模糊起音时刻。'],
['wave','music','边界条件与泛音','两端固定的理想弦只允许特定驻波，频率是基频的整数倍。实际琴弦的刚度会造成偏离。'],
['signal','sampling','混叠','等间隔采样后，相差采样频率整数倍的复指数序列无法区分。带限假设能排除这类歧义。'],
['sampling','mri','欠采样与折叠','沿相位编码方向等间隔跳行采样会缩小无混叠视野。多线圈的灵敏度差异可以提供额外空间信息。'],
['sampling','inverse','观测的零空间','若两个候选信号之差落在采样算子的零空间，数据就不能区分它们。先验条件可以缩小候选范围。'],
['mri','inverse','缺失频率的恢复','当只采集部分 k 空间时，多个图像可能符合数据。重建方法借助稀疏性等先验对候选解加以约束。'],
['wave','geo','波速与走时','地震波穿越不同岩层时传播速度改变。旅行时刻和反射波形携带地下介质信息。'],
['geo','inverse','旅行时层析','沿射线路径积分慢度可得到旅行时。反演依赖射线覆盖范围，缺少交叉的区域往往难以分辨。'],
['heat','inverse','热源反演','不同轨迹与功率组合可能产生接近的测温记录，联合估计时需要分析两者的可辨识性。'],
['plasma','wave','色散关系','在线性化冷等离子体模型中，波的频率与波数受电子密度影响。不同波模对应不同的色散关系。'],
['plasma','signal','诊断信号的时频谱','探针时间序列中的频谱峰可以提示集体振荡。单点频率通常不足以识别波的传播方向。'],
['traffic','inverse','不完整的路网观测','路段流量是多组出行路径汇合后的结果。即使无法唯一恢复需求，也可能判断扩建方案的优劣。'],
['traffic','wave','拥堵波','在连续交通流模型中，车辆密度满足守恒律。高密度区域的扰动可以逆着车流方向传播。']
]
const papers=[
['fourierPost',2,'从平移对称性到傅里叶分解','傅里叶分析 · 谱理论','我想把平移当成理解频率的起点。对复指数施加平移，改变的只有一个相位因子。\n\n> f(x + a) = exp(iξa) f(x)\n\n从这个性质出发，可以把频率理解成对平移的响应。下一步是比较圆周、实直线和有限循环群上的频率集合。'],
['harmPost',2,'从标量频率到矩阵频率的调和分析框架','调和分析 · 群表示论','圆周上的频率由整数标记。在非交换紧群上，我想用不可约酉表示替代这些标量频率。\n\n## 两个参照系\n- 圆周群上的特征标和傅里叶系数\n- 旋转群 SO(3) 上的矩阵系数与分块展开\n\n重点是找出卷积公式中对乘法次序敏感的部分。'],
['wavePost',2,'从波动方程的模态分解到非均匀介质中的传播','数学物理 · 波动方程','均匀介质里，空间傅里叶变换让各个波数独立演化。介质参数随位置变化后，不同频率分量可能重新耦合。\n\n我想从一维分层介质开始，对照界面反射和频域耦合这两种描述。'],
['quantPost',2,'位置与动量的对偶及其在量子系统中的推广','量子力学 · 表示论','从实直线上的平移与调制算子出发，比较连续空间和有限循环群上的傅里叶变换，梳理两类系统中位置与动量的对应关系。'],
['samplePost',2,'受限信号空间上的采样与稳定重建','采样理论 · 逆问题','希望把唯一重建与稳定重建分开讨论。前者要求采样算子在候选集合上单射，后者还需要控制观测误差导致的重建误差。'],
['radarPost',1,'雷达回波中的距离与多普勒频率联合估计','雷达成像 · 信号处理','同一距离单元内，强目标的谱旁瓣可能掩盖邻近的弱目标。我想比较矩形窗与 Hann 窗在不同观测时长下的表现，记录主瓣宽度与弱峰辨识率的变化。'],
['mriPost',1,'磁共振成像中欠采样伪影的结构与重建','医学成像 · 逆问题','以同一幅完整采样图像为参照，比较规则跳行与随机欠采样产生的伪影，区分采样几何和重建先验各自的影响。'],
['musicPost',1,'弦乐起音阶段的时频分辨率','音乐声学 · 信号处理','在相同音高下比较拨弦与弓弦的起音过程。短窗能定位瞬态，长窗更容易区分邻近分音。我想把两种尺度的谱图对齐，观察起音特征。']
]
for(const post of papers)if(!data.some(a=>a[0]===post[0]))data.push([...post,[]])
const picker=$('subject'),plot=$('plot'),note=$('explain'),trail=[]
const keys=Object.keys(subjects),ns='http://www.w3.org/2000/svg'
for(const key of keys)picker.add(new Option(subjects[key][0]+' · '+subjects[key][1],key))
plot.innerHTML='<svg role="group" aria-label="学科关系图"></svg><div class="zoom"><button aria-label="放大图谱">＋</button><button aria-label="缩小图谱">−</button><button aria-label="适应画布">⛶</button></div>'
const svg=plot.firstChild
function drawEl(parent,type,props={}){
 const el=document.createElementNS(ns,type)
 for(const k in props)el.setAttribute(k,props[k])
 parent.append(el);return el
}
const world=drawEl(svg,'g')
let center='fourier',chosen=null,drag=null,scale=1,dx=0,dy=0,W=0,H=0,raf=0,ticks=0
const seed=[[.49,.48],[.31,.31],[.17,.44],[.38,.17],[.66,.52],[.66,.32],[.82,.38],[.39,.7],[.28,.51],[.52,.79],[.92,.56],[.48,.31],[.78,.7],[.65,.87],[.12,.23],[.2,.1],[.49,.92],[.22,.76]]
const nodes={},links=edges.map((e,i)=>{
 const g=drawEl(world,'g',{class:'wire','aria-hidden':'true'})
 return {g,line:drawEl(g,'line'),e}
})
keys.forEach((k,i)=>{
 const degree=edges.filter(e=>e.slice(0,2).includes(k)).length
 const g=drawEl(world,'g',{class:'vertex',tabindex:0,role:'button','aria-label':subjects[k][0]})
 const r=3.6+degree*.93
 drawEl(g,'circle',{r:r+7,class:'halo'})
 drawEl(g,'circle',{r,class:'ball'})
 const text=drawEl(g,'text',{y:r+17,'text-anchor':'middle'})
 text.textContent=subjects[k][0]
 nodes[k]={g,x:0,y:0,vx:0,vy:0,r,degree,k}
 g.onpointerenter=()=>{if(!drag)highlight(k,null)}
 g.onpointerleave=()=>{if(!drag)highlight(center,chosen)}
 g.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();focusNode(k)}}
})
const all=Object.values(nodes)
function highlight(key,e){
 const near=new Set()
 for(const l of links){
 const on=e?l.e===e:l.e[0]===key||l.e[1]===key
 l.g.classList.toggle('lit',on)
 if(on){near.add(l.e[0]);near.add(l.e[1])}
 }
 for(const n of all){
 n.g.classList.toggle('active',e?n.k===e[0]||n.k===e[1]:n.k===key)
 n.g.classList.toggle('near',near.has(n.k))
 }
}
function noteFor(key,e){
 const a=e?e[0]:key,b=e&&e[1],sub=subjects[a]
 note.innerHTML='<small>'+(b?sub[0]+' × '+subjects[b][0]:sub[1]+'　/　'+nodes[a].degree+' 条联系')+'</small><h3>'+(b?e[2]:sub[0])+'</h3><p>'+(b?e[3]:sub[2])+'</p>'
 const linksPanel=document.createElement('div');linksPanel.className='chips'
 const add=(name,fn)=>{const button=document.createElement('button');button.textContent=name;button.onclick=fn;linksPanel.append(button)}
 if(e)for(const k of [a,b])add(subjects[k][0]+' ↗',()=>focusNode(k))
 else for(const edge of edges)if(edge[0]===key||edge[1]===key){
 let other=edge[0]===key?edge[1]:edge[0];add(subjects[other][0],()=>selectEdge(edge))
 }
 note.append(linksPanel)
 const head=document.createElement('div');head.className='relatedLabel';head.textContent='延伸讨论';note.append(head)
 for(const id of new Set([sub[3],...(b?[subjects[b][3]]:[])])){
 const post=data.find(a=>a[0]===id)
 const btn=document.createElement('button');btn.className='readTopic';btn.textContent=post[2]+' ›';btn.onclick=()=>detail(id);note.append(btn)
 }
}
function selectEdge(e){chosen=e;highlight(null,e);noteFor(center,e);$('prevNode').disabled=false}
function focusNode(key,remember=true){
 if(remember&&center!==key)trail.push(center)
 center=key;chosen=null;picker.value=key;$('prevNode').disabled=!trail.length
 highlight(key,null);noteFor(key,null)
 const n=nodes[key],x=n.x*scale+dx,y=n.y*scale+dy
 if(x<42||x>W-42||y<22||y>H-36){dx=W/2-n.x*scale;dy=H/2-n.y*scale;paint()}
}
function paint(){
 world.setAttribute('transform','translate('+dx+' '+dy+') scale('+scale+')')
 for(const n of all)n.g.setAttribute('transform','translate('+n.x+' '+n.y+')')
 for(const l of links){
 const a=nodes[l.e[0]],b=nodes[l.e[1]]
 {const el=l.line;
 el.setAttribute('x1',a.x);el.setAttribute('y1',a.y);el.setAttribute('x2',b.x);el.setAttribute('y2',b.y)
 }}
}
const calm=matchMedia('(prefers-reduced-motion: reduce)')
for(const n of all){
 n.parts=n.g.querySelectorAll('circle')
 n.pulse=n.angle=n.squash=n.speed=0
}
function deform(n){
 const stretch=Math.max(.8,Math.min(1.35,1+n.squash))
 const size=1+n.pulse
 const shape='rotate('+n.angle+') scale('+(stretch*size)+' '+(size/stretch)+')'
 for(const part of n.parts){
 if(calm.matches||Math.abs(n.squash)+Math.abs(n.pulse)<.001)part.removeAttribute('transform')
 else part.setAttribute('transform',shape)
 }
}
function tick(){
 for(let i=0;i<all.length;i++){
 const a=all[i],s=seed[i]
 a.vx+=(s[0]*W-a.x)*.028;a.vy+=(s[1]*H-a.y)*.028
 for(let j=0;j<i;j++){
 const b=all[j],x=a.x-b.x,y=a.y-b.y,r=Math.hypot(x,y)||.001
 const f=Math.min(4,6500/(r*r)) /r
 a.vx+=x*f;b.vx-=x*f;a.vy+=y*f;b.vy-=y*f
 if(Math.abs(x)<(W<450?70:88)&&Math.abs(y)<49){const v=(49-Math.abs(y))*.12*(y>=0?1:-1);a.vy+=v;b.vy-=v}
 }}
 for(const {e} of links){
 const a=nodes[e[0]],b=nodes[e[1]],x=b.x-a.x,y=b.y-a.y,r=Math.hypot(x,y)||1
 const f=(r-Math.min(W*.25,145))*.009/r
 a.vx+=x*f;b.vx-=x*f;a.vy+=y*f;b.vy-=y*f
 }
 for(const n of all){
 const held=drag?.n===n
 if(held)n.vx=n.vy=0
 const damp=calm.matches ? .73 : .855
 n.vx*=damp;n.vy*=damp
 if(!held&&Math.hypot(n.vx,n.vy)>1){
 n.angle=Math.atan2(n.vy,n.vx)*180/Math.PI
 }
 const goal=held ? .055 :Math.min(.16,Math.hypot(n.vx,n.vy)*.017)
 n.speed=(n.speed+(goal-n.squash)*.22)*.76
 n.squash+=n.speed
 n.pulse+=((held ? .19 : 0)-n.pulse)*.24
 if(held)continue
 n.x=Math.max(42,Math.min(W-42,n.x+n.vx));n.y=Math.max(24,Math.min(H-39,n.y+n.vy))
 }
}
let lastFrame=0
function animate(now){
 raf=0
 if(!lastFrame)lastFrame=now-17
 let steps=Math.min(4,Math.floor((now-lastFrame)/16.667))
 if(steps>0){
 lastFrame=now-((now-lastFrame)%16.667)
 while(steps--){tick();ticks--}
 for(const n of all)deform(n)
 paint()
 }
 if(ticks>0)raf=requestAnimationFrame(animate)
 else lastFrame=0
}
function settle(){ticks=95;if(!raf)raf=requestAnimationFrame(animate)}
function fit(){
 W=plot.clientWidth;H=plot.clientHeight;scale=1;dx=dy=0
 all.forEach((n,i)=>{n.x=seed[i][0]*W;n.y=seed[i][1]*H;n.vx=n.vy=0})
 for(let i=0;i<160;i++)tick()
 for(const n of all){n.squash=n.speed=n.pulse=0;deform(n)}
 paint()
}
function zoom(f,x=W/2,y=H/2){
 const z=Math.min(3.5,Math.max(.7,scale*f));dx=x-(x-dx)*z/scale;dy=y-(y-dy)*z/scale;scale=z;paint()
}
const controls=plot.querySelectorAll('.zoom button')
controls[0].onclick=()=>zoom(1.25);controls[1].onclick=()=>zoom(.8);controls[2].onclick=fit
svg.onwheel=ev=>{if(!ev.ctrlKey&&!ev.metaKey)return;ev.preventDefault();const r=svg.getBoundingClientRect();zoom(Math.exp(-ev.deltaY*.01),ev.clientX-r.left,ev.clientY-r.top)}
svg.onpointerdown=ev=>{
 if(ev.button!==0||drag)return
 const n=all.find(a=>a.g.contains(ev.target))
 drag={id:ev.pointerId,n,x:ev.clientX,y:ev.clientY,ox:n?n.x:dx,oy:n?n.y:dy,moved:false}
 svg.setPointerCapture(ev.pointerId)
}
svg.onpointermove=ev=>{
 if(!drag||drag.id!==ev.pointerId)return
 const x=ev.clientX-drag.x,y=ev.clientY-drag.y
 if(!drag.moved&&Math.hypot(x,y)<4)return
 drag.moved=true
 if(drag.n){
 const n=drag.n,px=n.x,py=n.y
 n.x=Math.max(42,Math.min(W-42,drag.ox+x/scale))
 n.y=Math.max(24,Math.min(H-39,drag.oy+y/scale))
 const ax=n.x-px,ay=n.y-py,d=Math.hypot(ax,ay)
 if(d>.1&&!calm.matches){
 n.angle=Math.atan2(ay,ax)*180/Math.PI
 n.squash=Math.min(.32,n.squash*.68+d*.025)
 n.speed=0;n.pulse=.18;deform(n)
 const m=Math.min(1,16/d)
 drag.throwX=ax*m;drag.throwY=ay*m;drag.time=performance.now()
 for(const {e} of links){
 const b=nodes[e[0]===n.k?e[1]:e[1]===n.k?e[0]:'']
 if(b){b.vx+=ax*m*.043;b.vy+=ay*m*.043}
 }
 }
 settle()
}
 else{dx=drag.ox+x;dy=drag.oy+y}
 paint()
}
svg.onpointerup=ev=>{
 if(!drag||drag.id!==ev.pointerId)return
 const d=drag;drag=null
 if(!d.moved&&d.n)focusNode(d.n.k)
 else if(d.n){
 const n=d.n
 n.vx=n.vy=0
 if(!calm.matches){
 const momentum=.44*Math.exp(-(performance.now()-(d.time||0))/62)
 n.vx=(d.throwX||0)*momentum;n.vy=(d.throwY||0)*momentum
 n.squash=.19;n.speed=-.14;n.pulse=.17
 }
 settle()
}
 highlight(center,chosen)
}
svg.onpointercancel=()=>{drag=null;settle()}
picker.onchange=()=>focusNode(picker.value)
$('prevNode').onclick=()=>{if(chosen)focusNode(center,false);else if(trail.length)focusNode(trail.pop(),false)}
$('homeNode').onclick=()=>{fit();focusNode('fourier')}
new ResizeObserver(()=>{if(plot.clientWidth!==W||plot.clientHeight!==H)fit()}).observe(plot)
fit();focusNode('fourier')
function networkFromPost(a,bar){
 const found=Object.keys(subjects).find(k=>subjects[k][3]===a[0])
 if(!found)return
 const b=document.createElement('button')
 b.textContent='学科图谱 ↗'
 b.onclick=()=>{modal.close();focusNode(found);$('network').scrollIntoView()}
 bar.append(b)
}

query.oninput=render;render()
function show(html){$('body').innerHTML=html;if(!modal.open)modal.showModal();modal.scrollTop=0}
function about(){show('<h2>关于 Orbis</h2><p>一个工程直觉、一处类比或一个还没想清楚的猜想，都可以成为讨论的起点。</p><p>回帖时可以追问、分享文献，或用一个例子试试这个想法。</p><p class="muted">离线演示，无公开发布或同行评审。</p>')}
function detail(id){
let a=data.find(x=>x[0]===id)
show('<small>'+types[a[1]]+'　/　'+esc(a[3])+'</small><h2>'+esc(a[2])+'</h2>'+markdown(a[4])+''+a[5].map(r=>'<article><small>'+esc(r[0])+'</small>'+markdown(r[1])+'</article>').join('')+'<form id="reply"><div><label><input style="width:auto" type="checkbox"> 分享研究进展（推导、证明、代码或实验）</label></div><textarea required placeholder="写下回复，支持 Markdown…" aria-label="回复"></textarea><button class="pill">回复（本地）</button></form>')
editor();showTags(a);connect(a);draft($('reply'),'orbisReply:'+id);$('reply').onsubmit=e=>{e.preventDefault();let f=e.target;if(!f[1].value.trim())return;a[5].push([f[0].checked?'研究进展 · 我':'我',f[1].value]);save();writeLocal("orbisReply:"+id,null);detail(id);$("reply").scrollIntoView({block:"center"})}}
function compose(){
show('<h2>发起讨论</h2><form id="compose"><select aria-label="板块"><option>工程与应用</option><option>基础理论</option></select><input required aria-label="标题" placeholder="标题" maxlength="120"><textarea required style="min-height:180px" aria-label="正文" placeholder="写下你的想法，支持 Markdown…"></textarea><button class="pill">发布到本地</button><small class="muted">演示版仅在当前浏览器保存。</small></form>')
editor();let f=$('compose');f[0].selectedIndex=idx===2?1:0;draft(f,'orbisDraft');const picked=chooseTags(f)
f.onsubmit=e=>{e.preventDefault();if(!f[1].value.trim()||!f[2].value.trim())return;data.unshift([String(Date.now()),f[0].selectedIndex+1,f[1].value,'我的帖子',f[2].value,[],true,[...picked]]);writeLocal('orbisDraftTags',null);save();writeLocal('orbisDraft',null);modal.close();filterBy(3)}}

document.querySelectorAll('.area canvas').forEach((c,index)=>{
 c.width=960;c.height=800
 const g=c.getContext('2d'),{sin,cos,PI}=Math
 g.lineWidth=1.7
 for(let j=0;j<85;j++){
 let a=j/85*PI
 g.beginPath()
 if(!index){
 g.strokeStyle='rgba(255,255,255,.51)'
 g.ellipse(530+142*cos(2*a),433+116*sin(2*a),295,143,a*2+.8,0,2*PI)
 }else{
 g.strokeStyle='rgba(151,23,37,.52)'
 for(let x=0;x<=960;x+=3){
 let y=220+6*j+130*sin(x*.006+a*.8)+56*cos(x*.011-a*.65)-.13*x
 g.lineTo(x,y)
 }}
 g.stroke()
 }
})
