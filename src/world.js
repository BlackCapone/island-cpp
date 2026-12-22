import * as THREE from 'three';
const rand=(a,b)=>a+Math.random()*(b-a);
export class WinterWorld {
  constructor(scene) {
    this.scene=scene; this.chunks=new Map(); this.chunkLength=90; this.lastForestChunk=null;
    this.materials={road:new THREE.MeshStandardMaterial({color:0x303940,roughness:.94}),snow:new THREE.MeshStandardMaterial({color:0xe3edf2,roughness:1}),bark:new THREE.MeshStandardMaterial({color:0x443b34,roughness:1}),pine:new THREE.MeshStandardMaterial({color:0x1d3835,roughness:1}),lamp:new THREE.MeshStandardMaterial({color:0x303b43,metalness:.7,roughness:.4})};
    this.treeInstances=new THREE.InstancedMesh(new THREE.ConeGeometry(1,5,7),this.materials.pine,900);
    this.trunkInstances=new THREE.InstancedMesh(new THREE.CylinderGeometry(.12,.2,1.7,6),this.materials.bark,900);
    this.scene.add(this.treeInstances,this.trunkInstances); this.dummy=new THREE.Object3D();
  }
  makeChunk(index) {
    const group=new THREE.Group(); group.position.z=-index*this.chunkLength;
    const road=new THREE.Mesh(new THREE.PlaneGeometry(13,this.chunkLength),this.materials.road); road.rotation.x=-Math.PI/2;road.position.y=.015;group.add(road);
    for(const side of [-1,1]) {
      const snow=new THREE.Mesh(new THREE.PlaneGeometry(35,this.chunkLength),this.materials.snow);snow.rotation.x=-Math.PI/2;snow.position.set(side*24,0,0);group.add(snow);
      for(let i=0;i<12;i++){const bank=new THREE.Mesh(new THREE.DodecahedronGeometry(rand(1.1,2.8),1),this.materials.snow);bank.position.set(side*rand(7,12),rand(.15,.55),rand(-45,45));bank.scale.y=rand(.35,.8);group.add(bank);}
      for(let i=0;i<9;i++){const pole=new THREE.Group();pole.position.set(side*9,0,-45+i*10);group.add(pole);const post=new THREE.Mesh(new THREE.CylinderGeometry(.07,.1,6.2,7),this.materials.lamp);post.position.y=3.1;pole.add(post);const arm=new THREE.Mesh(new THREE.BoxGeometry(1.6,.09,.09),this.materials.lamp);arm.position.set(-side*.65,6.05,0);pole.add(arm);const bulb=new THREE.PointLight(0xffe7c7,12,22,2);bulb.position.set(-side*1.35,5.9,0);pole.add(bulb);const glow=new THREE.Mesh(new THREE.SphereGeometry(.09,8,8),new THREE.MeshBasicMaterial({color:0xffe6c4}));glow.position.copy(bulb.position);pole.add(glow);}
    }
    const lineMat=new THREE.MeshBasicMaterial({color:0xd9e1e4});for(let z=-41;z<45;z+=9){const dash=new THREE.Mesh(new THREE.PlaneGeometry(.12,4),lineMat);dash.rotation.x=-Math.PI/2;dash.position.set(0,.035,z);group.add(dash);}
    this.scene.add(group);this.chunks.set(index,group);
  }
  update(z) {
    const current=Math.floor(-z/this.chunkLength);
    for(let i=current-2;i<=current+5;i++)if(!this.chunks.has(i))this.makeChunk(i);
    for(const [i,g] of this.chunks)if(i<current-3||i>current+6){this.scene.remove(g);this.chunks.delete(i);}
    if(this.lastForestChunk!==current){this.populateForest(current);this.lastForestChunk=current;}
  }
  populateForest(current) {
    let ti=0,bi=0;
    for(let c=current-2;c<=current+5;c++)for(const side of [-1,1])for(let j=0;j<18;j++){
      const z=-c*this.chunkLength+rand(-45,45),x=side*rand(17,55),h=rand(5,12),r=rand(2.2,4.5);
      this.dummy.position.set(x,h*.45,z);this.dummy.scale.set(r,h,r);this.dummy.rotation.set(0,rand(0,Math.PI),0);this.dummy.updateMatrix();this.treeInstances.setMatrixAt(ti++,this.dummy.matrix);
      this.dummy.position.set(x,.85,z);this.dummy.scale.set(.8,1.7,.8);this.dummy.rotation.set(0,0,0);this.dummy.updateMatrix();this.trunkInstances.setMatrixAt(bi++,this.dummy.matrix);
    }
    this.treeInstances.count=ti;this.trunkInstances.count=bi;this.treeInstances.instanceMatrix.needsUpdate=true;this.trunkInstances.instanceMatrix.needsUpdate=true;
  }
}