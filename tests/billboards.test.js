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
