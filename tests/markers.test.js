import test from 'node:test'
import assert from 'node:assert/strict'
import {markers,width} from '../src/markers.js'
import {length,roadEdge} from '../src/course.js'
import {Session} from '../src/racing.js'
import {formula,roadCars} from '../src/vehicles.js'

test('every braking board is within a metre of the pavement and clear of passing cars',()=>{
 assert.equal(markers.length,38)
 const game=new Session(false)
 for(const {s,x} of markers){
   const edge=roadEdge(s)
   assert.ok(Math.abs(x)-width/2>edge&&Math.abs(x)-width/2<edge+1)
   Object.assign(game.player,{s:s-2.8,x:Math.sign(x)*(edge-formula.width/2),v:93,side:0})
   game.update(.01,{gas:true,steer:0})
   assert.equal(game.brokenMarkers.size,0)
 }
})

test('clipping either side breaks a board once per session without wall damage',()=>{
 for(const spec of [formula,roadCars[0]]){
   for(const board of [markers[4],markers[14]]){
     const game=new Session(false,spec)
     const x=board.x-Math.sign(board.x)*(width/2+spec.width/2-.12)
     const pass=lap=>{
       Object.assign(game.player,{s:board.s+lap*length-4,x,v:spec.top,side:0})
       for(let i=0;i<15;i++)game.update(.01,{steer:0,gas:true})
     }
     pass(0)
     const hit=game.brokenMarkers.get(board)
     assert.ok(hit&&hit.speed>40)
     pass(1)
     assert.equal(game.brokenMarkers.get(board),hit)
     assert.equal(game.player.damage,0)
     assert.equal(game.player.crash,0)
     assert.equal(new Session(false,spec).brokenMarkers.size,0)
   }
 }
})
