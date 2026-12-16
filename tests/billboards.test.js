import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {billboards} from '../src/billboards.js'
import {sample} from '../src/course.js'
import {place} from '../src/graphics.js'

test('wall graphics read left to right from the track on both sides',t=>{
 t.mock.method(T.TextureLoader.prototype,'load',()=>new T.Texture())
 const stations=new Map()
 billboards(s=>{
   const group=new T.Group()
   place(group,sample(s))
   stations.set(s,group)
   return group
 })
 for(const [s,side] of [[0,1],[60,-1],[3440,-1]]){
   const mesh=stations.get(s).children[0]
   const {position,uv}=mesh.geometry.attributes
   assert.ok(position.getX(0)*side>0)
   assert.ok(position.getZ(4)<position.getZ(0))
   assert.ok((uv.getX(0)-uv.getX(4))*side>0)
   assert.ok(uv.getY(1)>uv.getY(0))
 }
})

test('removed arches, gantries, pavement logos and sponsor boards stay absent',t=>{
 t.mock.method(T.TextureLoader.prototype,'load',()=>new T.Texture())
 const stations=new Set()
 const groups=[]
 billboards(s=>{
   const group=new T.Group()
   place(group,sample(s))
   stations.add(s)
   groups.push(group)
   return group
 })
 for(const s of [965,3110,470,2110,4650,5990,210,1710,4490,6090,1830,5900]){
   assert.ok(!stations.has(s),'unexpected ad at '+s+' m')
 }
 // The shared atlas still reserves cells 6 and 19 for Harley and Kohler.
 for(const group of groups)group.traverse(mesh=>{
   if(!mesh.material?.map)return
   const uv=mesh.geometry.attributes.uv
   for(let i=0;i<uv.count;i++){
     const cell=Math.floor(uv.getX(i)*4)+4*Math.floor((1-uv.getY(i))*8)
     assert.ok(cell!==6&&cell!==19,'unused sponsor tile '+cell)
   }
 })
})
