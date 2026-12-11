import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { InstancedRigidBodies, RapierRigidBody, RigidBody, useRapier } from "@react-three/rapier";
import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const MainTreeLog = () => {
  console.log("TreeLogs MOUNT");
  const treeLogsArr = [
    {
      id: "treeLog1",
      position: new THREE.Vector3(12, 2, 12),
    },
    {
      id: "treeLog2",
      position: new THREE.Vector3(15, 1, 15),
    },
    {
      id: "treeLog3",
      position: new THREE.Vector3(16, 2, 16),
    },
    {
      id: "treeLog4",
      position: new THREE.Vector3(18, 1, 18),
    },
    {
      id: "treeLog5",
      position: new THREE.Vector3(18, 2, 20),
    },
    {
      id: "treeLog6",
      position: new THREE.Vector3(-42, 2, -44),
    },
  ];

  function TreeLogs() {
    const { scene, nodes } = useGLTF("./models/SurvivalKit/tree-log.glb", true);

    const treeNode = nodes["tree-log_1"] as THREE.Mesh;
    const geometry = treeNode.geometry;
    const material = treeNode.material;
    const instancedRapierBodies = React.useRef<RapierRigidBody[]>([]);

    const positions: [number, number, number][] = [];

    treeLogsArr.forEach((treeLogData) => {
      positions.push([treeLogData.position.x, treeLogData.position.y, treeLogData.position.z]);
    });

    const instances = treeLogsArr.map((log, i) => {
      return {
        key: log.id,
        position: log.position,
        angularDamping: 0.5,
        linearDamping: 0.5,
        scale: 0.8 + Math.random() * 2,
        "rotation-x": Math.random() / 16,
        "rotation-y": Math.random() / 16,
        userData: { id: log.id },
      };
    });

    const instancedMeshRef = useRef<any>(null);

    return (
      <>
        <InstancedRigidBodies
          type="dynamic"
          ref={instancedRapierBodies}
          instances={instances}
          colliders="hull"
        >
          <instancedMesh
            frustumCulled={false}
            ref={instancedMeshRef}
            args={[geometry, material, treeLogsArr.length]}
          />
        </InstancedRigidBodies>
      </>
    );
  }

  return (
    <>
      <TreeLogs></TreeLogs>
    </>
  );
};

export default MainTreeLog;
