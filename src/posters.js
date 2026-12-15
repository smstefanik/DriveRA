import {paint,random} from './graphics.js'

// Original screen-print designs, arranged left to right across the two wings.
const films=[
 ['American History X','#ddd9ce','#fff'],
 ['Fight Club','#250d24','#ffd7ec'],
 ['The Matrix','#010e12','#aeffcd'],
 ['Office Space','#fffaf0','#262222'],
 ['A Night at the Roxbury','#180933','#64f9ff'],
 ['Gladiator','#e8b361','#ffe8b0'],
 ["There's Something About Mary",'#fff6eb','#ab1536'],
 ['Blade','#110e18','#ddd'],
 ['Rush Hour','#f5251e','#ffe051'],
 ['American Pie','#fff1cc','#492629'],
 ['Eyes Wide Shut','#220d40','#ffda93'],
 ['Mission: Impossible 2','#211619','#ffdeaf'],
 ['American Psycho','#e6e5de','#1b2532'],
 ['Snatch','#ffd321','#181716']
]
export function moviePoster(index){
 const [title,bg,ink]=films[index],rand=random(272+index)
 const tex=paint(400,600,c=>{
   c.scale(4/3,4/3)
   const rect=(color,x,y,w,h,r=0)=>{
     c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
   }
   const path=(color,d)=>{c.fillStyle=color;c.fill(new Path2D(d))}
   const disc=(color,x,y,r)=>{
     c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()
   }
   function type(str,y,size,color=ink,font='Arial',width=268){
     c.fillStyle=color;c.font='900 '+size+'px '+font;c.textAlign='center'
     c.fillText(str,150,y,width)
   }
   function turn(angle,draw,cy=195){
     c.save();c.translate(150,cy);c.rotate(angle);c.translate(-150,-cy);draw();c.restore()
   }
   rect(bg,0,0,300,450)
   switch(title){
     case 'American History X':
       for(let i=0;i<12;i++)rect('#66635e',0,20+i*24,300,1)
       path('#191919','M0 0H90L150 97 217 0H300L199 151 300 284H202L146 207 91 284H0L99 144Z')
       rect('#181818',0,284,300,166)
       type('AMERICAN',339,48);type('HISTORY',391,54,'#ece9df','Arial',196)
       turn(-.12,()=>type('X',265,230,'#b4181d'))
       break
     case 'Fight Club':
       for(let i=0;i<120;i++){
         const x=rand()*300,y=rand()*450,r=rand()*17
         disc('#ff8abe38',x,y,r);disc(bg,x+1,y+1,r*.87)
       }
       turn(-.28,()=>{
         rect('#9b245e',21,112,258,186,37);rect('#fd61ad',21,94,258,182,37)
         rect('#ff96cc',32,104,236,160,28);rect('#ee509e',36,110,228,150,25)
         type('FIGHT',181,75,'#ffe1ee','Arial',202);type('CLUB',244,75,'#ffe1ee','Arial',202)
       })
       break
     case 'The Matrix':
       c.font='bold 14px monospace'
       for(let x=0;x<300;x+=13){
         const end=rand()*260+36
         for(let y=end;y>0;y-=14){
           c.fillStyle=y===end?'white':'rgba(35,253,134,'+rand()+')'
           c.fillText(rand()>.5?'1':'0',x,y)
         }
       }
       type('T H E',313,24);type('MATRIX',384,74,ink,'Georgia')
       break
     case 'Office Space':
       rect('#222838',102,85,96,172,42)
       for(let i=0;i<43;i++){
         const x=81+rand()*99,y=68+rand()*190
         turn(rand()*.4-.2,()=>{
           rect('#241b1c33',x+2,y+4,43,43);rect(i%2?'#ffdc27':'#ffed65',x,y,43,43)
           rect('#a7752566',x+6,y+11,27,1)
         })
       }
       type('office',351,69,'#cb241c');type('space',397,67)
       break
     case 'A Night at the Roxbury':
       for(let i=0;i<24;i++)turn(i*Math.PI/12,()=>rect('#c028912e',149,-90,13,285))
       disc('#ff40b1',150,163,102)
       for(let i=-9;i<=9;i++)for(let j=-9;j<=9;j++){
         if(i*i+j*j<80)rect(['#70f5ff','#fbf7ff','#525dcf','#d42bad'][Math.floor(rand()*4)],144+i*11,157+j*11,10,10)
       }
       type('A NIGHT AT THE',319,29);type('ROXBURY',383,69,'#ff5cca')
       break
     case 'Gladiator':
       disc('#fff0be',151,135,89)
       path('#995726','M0 160L300 82V450H0Z')
       for(let i=0;i<8;i++){
         const h=145-10*i
         rect('#492c1d',i*40,h+60,29,180,15)
         rect('#492c1d',i*40,h+10,29,44,14)
       }
       path('#221d1a','M0 273L300 222V450H0Z')
       type('GLADIATOR',359,48,ink,'Georgia')
       break
     case "There's Something About Mary":
       for(let i=0;i<12;i++)turn(i*Math.PI/6,()=>rect('#ffc527',132,29,36,108,18),160)
       disc('#e94157',150,160,51)
       c.save();c.translate(0,-35)
       path('#fff','M150 228C74 171 139 151 150 181C161 151 226 171 150 228')
       c.restore()
       type("there’s something",304,29);type('about',333,30)
       type('Mary',399,83,'#eb324a','Georgia')
       break
     case 'Blade':
       disc('#b21426',150,158,111)
       for(let i=0;i<4;i++)path(i%2?'#181520':'#fff3ec','M'+(i*60+80)+' 0l32 0 -127 316Z')
       type('B L A D E',377,65)
       break
     case 'Rush Hour':
       for(let i=0;i<17;i++)turn(-.55,()=>rect('#ffad28',-100,20+i*19,rand()*420,5))
       c.save();c.translate(0,-27)
       disc('#191418',150,157,111);disc('#ffdd42',150,157,99)
       path('#15151a','M141 73H159V151L223 180 216 196 141 165Z')
       c.restore()
       turn(-.1,()=>{type('RUSH',324,78,'#15151a');type('HOUR',392,83,'white')})
       break
     case 'American Pie':
       disc('#774335',150,161,119);disc('#eb9b37',150,155,117);disc('#af3b22',150,155,99)
       for(const angle of [-.72,.72])turn(angle,()=>{
         for(let i=-3;i<=3;i++){
           const h=Math.sqrt(100**2-(i*29)**2)
           rect('#ffca6a',143+i*29,155-h,14,h*2,6)
         }
       },155)
       type('AMERICAN',331,46,'#234e89');type('PIE',398,83,'#c62428')
       break
     case 'Eyes Wide Shut':
       for(let i=0;i<9;i++)disc('#4f1d64',i*39,0,83)
       path('#e4ad54','M15 111Q105 98 150 150Q195 98 285 111Q274 223 186 204L150 244 114 204Q26 223 15 111')
       for(const side of [-1,1]){
         turn(side*.23,()=>rect(bg,150+side*69-38,151,76,33,17))
       }
       type('EYES',294,51,ink,'Georgia');type('WIDE',345,51,ink,'Georgia');type('SHUT',395,51,ink,'Georgia')
       break
     case 'Mission: Impossible 2':
       for(let i=0;i<165;i++)turn(-.48,()=>rect(i%2?'#ff4113':'#ff9d13',rand()*330,rand()*299,rand()*164,rand()*6))
       type('2',269,280,'#ff5411')
       type('MISSION:',340,51);type('IMPOSSIBLE',387,47,'white')
       break
     case 'American Psycho':
       path('#202635','M0 36L150 283 300 36V450H0Z')
       path('#ab1627','M117 54H183L162 94 182 239 150 286 118 239 138 94Z')
       for(let i=0;i<51;i++)disc('#b01a29',rand()*150,rand()*172,rand()**3*10)
       type('AMERICAN',333,47,'white','Georgia');type('PSYCHO',384,55,'#ff393c','Georgia')
       break
     case 'Snatch':
       turn(-.17,()=>{
         path(ink,'M25 133L75 76H225L275 133 150 278Z')
         path(bg,'M53 126L78 95 103 126ZM119 126L150 94 181 126ZM197 126L222 95 247 126ZM54 142H101L131 233ZM117 142H183L150 249ZM199 142H246L169 233Z')
       })
       type('snatch.',374,92)
   }
   for(let i=0;i<9500;i++)rect(i%2?'#ffffff1a':'#00000015',rand()*300,rand()*450,1,1)
   for(let i=0;i<3;i++){
     for(let x=49;x<250;x+=4)rect(ink,x,417+i*5,rand()*3,3)
   }
 })
 tex.name=title
 return tex
}
