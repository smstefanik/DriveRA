// Public-domain USGS 3DEP terrain heights in feet, read from the elevation
// trace at https://trackmotorsport.app/tracks/road-america/ (25 m source,
// ~20 m plotted spacing). Average the two readings at the timing line.
// Each row spans about 240 m. The first point repeats after 6,482 m.
const feet=[
 1053.7,1055.6,1056.7,1058.2,1059.1,1059.9,1061.1,1062.0,1062.5,1063.7,1064.0,1063.7,
 1062.5,1061.4,1059.6,1058.5,1057.9,1057.3,1058.2,1058.8,1059.4,1059.9,1060.5,1060.5,
 1060.5,1059.6,1059.4,1058.8,1057.9,1057.0,1055.9,1054.7,1053.8,1053.3,1053.0,1053.0,
 1053.0,1053.0,1053.0,1052.4,1051.8,1050.1,1048.0,1044.8,1041.6,1037.6,1033.8,1030.0,
 1026.5,1023.6,1021.0,1018.4,1016.4,1014.6,1013.2,1011.7,1010.9,1009.7,1009.4,1009.1,
 1008.8,1008.8,1008.8,1008.8,1008.8,1008.8,1009.1,1009.4,1010.0,1011.2,1012.3,1013.8,
 1014.9,1016.1,1016.4,1016.4,1016.1,1014.9,1014.1,1012.9,1011.5,1010.9,1009.7,1008.5,
 1008.0,1007.4,1007.4,1007.4,1007.4,1008.0,1008.0,1008.0,1008.0,1007.4,1007.1,1007.1,
 1006.8,1006.5,1006.5,1005.9,1005.1,1003.9,1001.6,999.3,996.6,994.0,991.1,987.9,
 985.0,982.1,978.9,975.7,973.4,971.4,969.9,968.8,968.2,968.2,968.2,969.1,
 971.1,974.9,979.8,985.6,991.7,998.1,1003.6,1008.0,1011.2,1012.9,1013.2,1013.2,
 1012.0,1011.5,1010.6,1010.0,1009.7,1009.1,1008.0,1006.2,1004.5,1002.2,999.5,996.9,
 994.6,992.6,990.5,987.9,985.0,981.8,978.9,975.7,972.3,969.4,966.5,964.1,
 961.8,959.5,957.5,955.4,953.7,952.5,951.6,951.1,950.8,950.5,950.5,949.9,
 949.9,949.6,949.6,949.3,949.3,949.0,949.0,949.0,948.7,948.2,947.6,946.7,
 945.5,943.8,941.5,938.9,935.7,931.9,928.4,924.9,922.0,919.7,918.0,916.5,
 915.1,914.2,913.0,911.6,910.4,909.3,908.7,908.1,906.4,904.3,902.0,899.4,
 896.5,894.5,894.7,894.2,893.3,893.0,892.4,891.5,888.9,887.2,886.6,885.7,
 884.9,884.6,884.3,884.3,884.0,884.0,884.3,884.3,884.6,884.9,885.5,886.0,
 886.3,886.9,887.2,887.5,888.1,888.1,888.1,887.5,887.5,887.5,887.5,887.2,
 887.5,887.5,887.5,887.5,888.1,888.1,888.4,888.6,888.9,888.9,889.2,889.8,
 890.1,891.0,891.5,892.1,893.3,894.5,896.2,898.2,900.5,902.6,905.5,908.1,
 910.4,912.2,914.2,916.5,919.1,922.0,924.9,928.7,933.4,938.0,942.9,947.3,
 951.6,955.4,958.0,959.5,960.1,960.6,960.6,960.6,960.6,960.6,960.6,960.6,
 960.1,960.1,959.8,959.8,960.1,960.1,960.6,961.5,963.3,964.7,966.5,967.9,
 969.4,971.1,972.0,973.4,975.5,978.4,983.9,990.5,998.1,1005.6,1013.8,1021.0,
 1026.3,1030.0,1033.5,1036.4,1039.0,1041.6,1044.0,1046.6,1048.6,1050.1,1051.2,1052.1,
]

// Match source distances to the game's apexes so differences in the plan
// (particularly around the Kink) don't shift the hills down the road.
const markers=[
 [1,675],[3,1130],[5,2326],[6,2611],[7,2856],[8,3271],
 [9,3471],[11,4172],[12,5177],[13,5482],[14,5822]
]
const sourceLength=6482
export function applyElevation(plan,turns,length){
 const stations=[[0,0],...markers.map(([n,d])=>[turns[n-1].s,d]),[length,sourceLength]]
 // Resample to uniform game distances before smoothing. Use a cyclic cubic
 // B-spline to filter DEM rounding noise and keep the grade smooth at the seam.
 const count=feet.length
 let segment=1
 const knots=Array.from({length:count},(_,i)=>{
   const s=length*i/count
   while(s>stations[segment][0])segment++
   const [a,u]=stations[segment-1],[b,v]=stations[segment]
   const x=(u+(v-u)*(s-a)/(b-a))*count/sourceLength
   const j=Math.floor(x)
   return feet[j]+(feet[(j+1)%count]-feet[j])*(x-j)
 })
 function height(i){
   const x=i*count/plan.length,j=Math.floor(x),t=x-j
   const a=knots[(j+count-1)%count],b=knots[j],c=knots[(j+1)%count],d=knots[(j+2)%count]
   return (a*(1-t)**3+b*(4-6*t*t+3*t**3)+c*(1+3*t+3*t*t-3*t**3)+d*t**3)/6
 }
 const profile=plan.map((_,i)=>height(i))
 // Road America's track notes specify the drop from the stripe to Kettle
 // Bottoms. Distribute the discrepancy over the long approaches to the
 // valley, leaving local grades on the two big climbs intact.
 const bottom=Math.min(...profile)
 const correction=profile[0]-bottom-160
 const smooth=t=>t*t*(3-2*t)
 const from=turns[5].s,low=turns[10].s,exit=turns[11].s,top=turns[13].s
 plan.forEach((p,i)=>{
   const s=i*length/plan.length
   const weight=s<from||s>top?0:s<low?smooth((s-from)/(low-from)):s<=exit?1:smooth((top-s)/(top-exit))
   p.y=(profile[i]-bottom-correction*(1-weight))*.3048
 })
}
