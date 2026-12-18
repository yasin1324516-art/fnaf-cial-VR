
gdjs.evtsExt__Wire3D__Wire = gdjs.evtsExt__Wire3D__Wire || {};

/**
 * Behavior generated from 3D wire to another object
 */
gdjs.evtsExt__Wire3D__Wire.Wire = class Wire extends gdjs.RuntimeBehavior {
  constructor(instanceContainer, behaviorData, owner) {
    super(instanceContainer, behaviorData, owner);
    this._runtimeScene = instanceContainer;

    this._onceTriggers = new gdjs.OnceTriggers();
    this._behaviorData = {};
    this._sharedData = gdjs.evtsExt__Wire3D__Wire.Wire.getSharedData(
      instanceContainer,
      behaviorData.name
    );
    
    this._behaviorData.TargetObjectName = behaviorData.TargetObjectName !== undefined ? behaviorData.TargetObjectName : "";
    this._behaviorData.TargetInstanceIndex = behaviorData.TargetInstanceIndex !== undefined ? behaviorData.TargetInstanceIndex : Number("0") || 0;
    this._behaviorData.Radius = behaviorData.Radius !== undefined ? behaviorData.Radius : Number("1") || 0;
    this._behaviorData.Sag = behaviorData.Sag !== undefined ? behaviorData.Sag : Number("10") || 0;
    this._behaviorData.Segments = behaviorData.Segments !== undefined ? behaviorData.Segments : Number("12") || 0;
    this._behaviorData.Color = behaviorData.Color !== undefined ? behaviorData.Color : "17;17;17";
  }

  // Hot-reload:
  applyBehaviorOverriding(behaviorOverriding) {
    
    if (behaviorOverriding.TargetObjectName !== undefined)
      this._behaviorData.TargetObjectName = behaviorOverriding.TargetObjectName;
    if (behaviorOverriding.TargetInstanceIndex !== undefined)
      this._behaviorData.TargetInstanceIndex = behaviorOverriding.TargetInstanceIndex;
    if (behaviorOverriding.Radius !== undefined)
      this._behaviorData.Radius = behaviorOverriding.Radius;
    if (behaviorOverriding.Sag !== undefined)
      this._behaviorData.Sag = behaviorOverriding.Sag;
    if (behaviorOverriding.Segments !== undefined)
      this._behaviorData.Segments = behaviorOverriding.Segments;
    if (behaviorOverriding.Color !== undefined)
      this._behaviorData.Color = behaviorOverriding.Color;

    return true;
  }

  getProperties() {
    return {
      
    TargetObjectName: this._behaviorData.TargetObjectName,
    TargetInstanceIndex: this._behaviorData.TargetInstanceIndex,
    Radius: this._behaviorData.Radius,
    Sag: this._behaviorData.Sag,
    Segments: this._behaviorData.Segments,
    Color: this._behaviorData.Color,
    };
  }

  // Network sync:
  getNetworkSyncData(syncOptions) {
    return {
      ...super.getNetworkSyncData(syncOptions),
      props: this.getProperties()
    };
  }
  updateFromNetworkSyncData(networkSyncData, options) {
    super.updateFromNetworkSyncData(networkSyncData, options);
    
    if (networkSyncData.props.TargetObjectName !== undefined)
      this._behaviorData.TargetObjectName = networkSyncData.props.TargetObjectName;
    if (networkSyncData.props.TargetInstanceIndex !== undefined)
      this._behaviorData.TargetInstanceIndex = networkSyncData.props.TargetInstanceIndex;
    if (networkSyncData.props.Radius !== undefined)
      this._behaviorData.Radius = networkSyncData.props.Radius;
    if (networkSyncData.props.Sag !== undefined)
      this._behaviorData.Sag = networkSyncData.props.Sag;
    if (networkSyncData.props.Segments !== undefined)
      this._behaviorData.Segments = networkSyncData.props.Segments;
    if (networkSyncData.props.Color !== undefined)
      this._behaviorData.Color = networkSyncData.props.Color;
  }

  // Properties:
  
  _getTargetObjectName() {
    return this._behaviorData.TargetObjectName !== undefined ? this._behaviorData.TargetObjectName : "";
  }
  _setTargetObjectName(newValue) {
    this._behaviorData.TargetObjectName = newValue;
  }
  _getTargetInstanceIndex() {
    return this._behaviorData.TargetInstanceIndex !== undefined ? this._behaviorData.TargetInstanceIndex : Number("0") || 0;
  }
  _setTargetInstanceIndex(newValue) {
    this._behaviorData.TargetInstanceIndex = newValue;
  }
  _getRadius() {
    return this._behaviorData.Radius !== undefined ? this._behaviorData.Radius : Number("1") || 0;
  }
  _setRadius(newValue) {
    this._behaviorData.Radius = newValue;
  }
  _getSag() {
    return this._behaviorData.Sag !== undefined ? this._behaviorData.Sag : Number("10") || 0;
  }
  _setSag(newValue) {
    this._behaviorData.Sag = newValue;
  }
  _getSegments() {
    return this._behaviorData.Segments !== undefined ? this._behaviorData.Segments : Number("12") || 0;
  }
  _setSegments(newValue) {
    this._behaviorData.Segments = newValue;
  }
  _getColor() {
    return this._behaviorData.Color !== undefined ? this._behaviorData.Color : "17;17;17";
  }
  _setColor(newValue) {
    this._behaviorData.Color = newValue;
  }
}

/**
 * Shared data generated from 3D wire to another object
 */
gdjs.evtsExt__Wire3D__Wire.Wire.SharedData = class WireSharedData {
  constructor(sharedData) {
    
  }
  
  // Shared properties:
  
}

gdjs.evtsExt__Wire3D__Wire.Wire.getSharedData = function(instanceContainer, behaviorName) {
  if (!instanceContainer._Wire3D_WireSharedData) {
    const initialData = instanceContainer.getInitialSharedDataForBehavior(
      behaviorName
    );
    instanceContainer._Wire3D_WireSharedData = new gdjs.evtsExt__Wire3D__Wire.Wire.SharedData(
      initialData
    );
  }
  return instanceContainer._Wire3D_WireSharedData;
}

// Methods:
gdjs.evtsExt__Wire3D__Wire.Wire.prototype.onCreatedContext = {};
gdjs.evtsExt__Wire3D__Wire.Wire.prototype.onCreatedContext.idToCallbackMap = new Map();
gdjs.evtsExt__Wire3D__Wire.Wire.prototype.onCreatedContext.GDObjectObjects1= [];


gdjs.evtsExt__Wire3D__Wire.Wire.prototype.onCreatedContext.userFunc0x1ee3a18 = function GDJSInlineCode(runtimeScene, objects, eventsFunctionContext) {
"use strict";
var objs = eventsFunctionContext.getObjects("Object");
var behaviorName = eventsFunctionContext.getBehaviorName("Behavior");
for (var i = 0; i < objs.length; i++) {
    var beh = objs[i].getBehavior(behaviorName);
    if (!beh) continue;
    beh._wire = null;
}
};
gdjs.evtsExt__Wire3D__Wire.Wire.prototype.onCreatedContext.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{

gdjs.copyArray(eventsFunctionContext.getObjects("Object"), gdjs.evtsExt__Wire3D__Wire.Wire.prototype.onCreatedContext.GDObjectObjects1);

const objects = gdjs.evtsExt__Wire3D__Wire.Wire.prototype.onCreatedContext.GDObjectObjects1;
gdjs.evtsExt__Wire3D__Wire.Wire.prototype.onCreatedContext.userFunc0x1ee3a18(runtimeScene, objects, eventsFunctionContext);

}


};

gdjs.evtsExt__Wire3D__Wire.Wire.prototype.onCreated = function(parentEventsFunctionContext) {

var that = this;
var runtimeScene = this._runtimeScene;
let scopeInstanceContainer = null;
var thisObjectList = [this.owner];
var Object = Hashtable.newFrom({Object: thisObjectList});
var Behavior = this.name;
var eventsFunctionContext = {
  _objectsMap: {
"Object": Object
},
  _objectArraysMap: {
"Object": thisObjectList
},
  _behaviorNamesMap: {
"Behavior": Behavior
},
  globalVariablesForExtension: runtimeScene.getGame().getVariablesForExtension("Wire3D"),
  sceneVariablesForExtension: runtimeScene.getScene().getVariablesForExtension("Wire3D"),
  localVariables: [],
  getObjects: function(objectName) {
    return eventsFunctionContext._objectArraysMap[objectName] || [];
  },
  getObjectsLists: function(objectName) {
    return eventsFunctionContext._objectsMap[objectName] || null;
  },
  getBehaviorName: function(behaviorName) {
    return eventsFunctionContext._behaviorNamesMap[behaviorName] || behaviorName;
  },
  createObject: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    if (objectsList) {
      const object = parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
        parentEventsFunctionContext.createObject(objectsList.firstKey()) :
        runtimeScene.createObject(objectsList.firstKey());
      if (object) {
        objectsList.get(objectsList.firstKey()).push(object);
        if (!(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName))) {
          eventsFunctionContext._objectArraysMap[objectName].push(object);
        }
      }
      return object;
    }
    return null;
  },
  getInstancesCountOnScene: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    let count = 0;
    if (objectsList) {
      for(const objectName in objectsList.items)
        count += parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
parentEventsFunctionContext.getInstancesCountOnScene(objectName) :
        runtimeScene.getInstancesCountOnScene(objectName);
    }
    return count;
  },
  getLayer: function(layerName) {
    return runtimeScene.getLayer(layerName);
  },
  getArgument: function(argName) {
    return "";
  },
  getOnceTriggers: function() { return that._onceTriggers; }
};

gdjs.evtsExt__Wire3D__Wire.Wire.prototype.onCreatedContext.GDObjectObjects1.length = 0;

gdjs.evtsExt__Wire3D__Wire.Wire.prototype.onCreatedContext.eventsList0(runtimeScene, eventsFunctionContext);
gdjs.evtsExt__Wire3D__Wire.Wire.prototype.onCreatedContext.GDObjectObjects1.length = 0;


return;
}
gdjs.evtsExt__Wire3D__Wire.Wire.prototype.onDestroyContext = {};
gdjs.evtsExt__Wire3D__Wire.Wire.prototype.onDestroyContext.idToCallbackMap = new Map();
gdjs.evtsExt__Wire3D__Wire.Wire.prototype.onDestroyContext.GDObjectObjects1= [];


gdjs.evtsExt__Wire3D__Wire.Wire.prototype.onDestroyContext.userFunc0x1ee3950 = function GDJSInlineCode(runtimeScene, objects, eventsFunctionContext) {
"use strict";
var objs = eventsFunctionContext.getObjects("Object");
var behaviorName = eventsFunctionContext.getBehaviorName("Behavior");
for (var i = 0; i < objs.length; i++) {
    var beh = objs[i].getBehavior(behaviorName);
    if (!beh || !beh._wire) continue;
    var W = beh._wire;
    if (W.mesh) {
        if (W.mesh.parent) W.mesh.parent.remove(W.mesh);
        W.mesh.geometry.dispose();
    }
    if (W.mat) W.mat.dispose();
    beh._wire = null;
}
};
gdjs.evtsExt__Wire3D__Wire.Wire.prototype.onDestroyContext.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{

gdjs.copyArray(eventsFunctionContext.getObjects("Object"), gdjs.evtsExt__Wire3D__Wire.Wire.prototype.onDestroyContext.GDObjectObjects1);

const objects = gdjs.evtsExt__Wire3D__Wire.Wire.prototype.onDestroyContext.GDObjectObjects1;
gdjs.evtsExt__Wire3D__Wire.Wire.prototype.onDestroyContext.userFunc0x1ee3950(runtimeScene, objects, eventsFunctionContext);

}


};

gdjs.evtsExt__Wire3D__Wire.Wire.prototype.onDestroy = function(parentEventsFunctionContext) {

var that = this;
var runtimeScene = this._runtimeScene;
let scopeInstanceContainer = null;
var thisObjectList = [this.owner];
var Object = Hashtable.newFrom({Object: thisObjectList});
var Behavior = this.name;
var eventsFunctionContext = {
  _objectsMap: {
"Object": Object
},
  _objectArraysMap: {
"Object": thisObjectList
},
  _behaviorNamesMap: {
"Behavior": Behavior
},
  globalVariablesForExtension: runtimeScene.getGame().getVariablesForExtension("Wire3D"),
  sceneVariablesForExtension: runtimeScene.getScene().getVariablesForExtension("Wire3D"),
  localVariables: [],
  getObjects: function(objectName) {
    return eventsFunctionContext._objectArraysMap[objectName] || [];
  },
  getObjectsLists: function(objectName) {
    return eventsFunctionContext._objectsMap[objectName] || null;
  },
  getBehaviorName: function(behaviorName) {
    return eventsFunctionContext._behaviorNamesMap[behaviorName] || behaviorName;
  },
  createObject: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    if (objectsList) {
      const object = parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
        parentEventsFunctionContext.createObject(objectsList.firstKey()) :
        runtimeScene.createObject(objectsList.firstKey());
      if (object) {
        objectsList.get(objectsList.firstKey()).push(object);
        if (!(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName))) {
          eventsFunctionContext._objectArraysMap[objectName].push(object);
        }
      }
      return object;
    }
    return null;
  },
  getInstancesCountOnScene: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    let count = 0;
    if (objectsList) {
      for(const objectName in objectsList.items)
        count += parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
parentEventsFunctionContext.getInstancesCountOnScene(objectName) :
        runtimeScene.getInstancesCountOnScene(objectName);
    }
    return count;
  },
  getLayer: function(layerName) {
    return runtimeScene.getLayer(layerName);
  },
  getArgument: function(argName) {
    return "";
  },
  getOnceTriggers: function() { return that._onceTriggers; }
};

gdjs.evtsExt__Wire3D__Wire.Wire.prototype.onDestroyContext.GDObjectObjects1.length = 0;

gdjs.evtsExt__Wire3D__Wire.Wire.prototype.onDestroyContext.eventsList0(runtimeScene, eventsFunctionContext);
gdjs.evtsExt__Wire3D__Wire.Wire.prototype.onDestroyContext.GDObjectObjects1.length = 0;


return;
}
gdjs.evtsExt__Wire3D__Wire.Wire.prototype.doStepPostEventsContext = {};
gdjs.evtsExt__Wire3D__Wire.Wire.prototype.doStepPostEventsContext.idToCallbackMap = new Map();
gdjs.evtsExt__Wire3D__Wire.Wire.prototype.doStepPostEventsContext.GDObjectObjects1= [];


gdjs.evtsExt__Wire3D__Wire.Wire.prototype.doStepPostEventsContext.userFunc0x1ee81e8 = function GDJSInlineCode(runtimeScene, objects, eventsFunctionContext) {
"use strict";
var objs = eventsFunctionContext.getObjects("Object");
var behaviorName = eventsFunctionContext.getBehaviorName("Behavior");

function center(o) {
    var z = typeof o.getCenterZInScene === "function" ? o.getCenterZInScene()
        : typeof o.getZ === "function" ? o.getZ() + (typeof o.getDepth === "function" ? o.getDepth() / 2 : 0)
        : 0;
    return new THREE.Vector3(o.getCenterXInScene(), o.getCenterYInScene(), z);
}

// رنگ به صورت "R;G;B" یا "#rrggbb"
function parseColor(s) {
    s = String(s).trim();
    if (s.charAt(0) === "#") return parseInt(s.slice(1), 16) || 0;
    var p = s.split(";").map(Number);
    if (p.length >= 3 && !p.some(isNaN)) return ((p[0] & 255) << 16) | ((p[1] & 255) << 8) | (p[2] & 255);
    return 0x111111;
}

for (var i = 0; i < objs.length; i++) {
    var obj = objs[i];
    var beh = obj.getBehavior(behaviorName);
    if (!beh) continue;

    var layer = runtimeScene.getLayer(obj.getLayer());
    var sc = layer && layer.getRenderer().getThreeScene ? layer.getRenderer().getThreeScene() : null;
    if (!sc) continue;

    var W = beh._wire || (beh._wire = { mesh: null, last: "", mat: null });

    var tName = String(beh._getTargetObjectName());
    var tIndex = Math.max(0, Math.floor(Number(beh._getTargetInstanceIndex())) || 0);
    var cands = tName ? runtimeScene.getObjects(tName) : null;
    var target = cands && cands.length > tIndex ? cands[tIndex] : null;

    // هدف پیدا نشد: سیم مخفی می‌شود
    if (!target || target === obj) {
        if (W.mesh) W.mesh.visible = false;
        continue;
    }

    var radius = Number(beh._getRadius()) || 1;
    var sag = Number(beh._getSag()) || 0;
    var segments = Math.max(2, Math.floor(Number(beh._getSegments())) || 12);
    var colorHex = parseColor(beh._getColor());

    if (!W.mat) W.mat = new THREE.MeshBasicMaterial({ color: colorHex });
    else if (W.mat.color.getHex() !== colorHex) W.mat.color.setHex(colorHex);

    var p0 = center(obj), p1 = center(target);

    // فقط وقتی یکی از دو سر یا تنظیمات عوض شد دوباره بساز
    var key = [p0.x, p0.y, p0.z, p1.x, p1.y, p1.z].map(function (n) { return Math.round(n * 2); }).join(",")
        + "|" + radius + "|" + sag + "|" + segments;
    if (key !== W.last || !W.mesh) {
        W.last = key;
        var mid = p0.clone().add(p1).multiplyScalar(0.5);
        mid.z -= sag;                         // Z بالا است؛ کم کردن Z یعنی آویزان شدن
        var curve = new THREE.QuadraticBezierCurve3(p0, mid, p1);
        var geo = new THREE.TubeGeometry(curve, segments, radius, 5, false);
        if (W.mesh) {
            W.mesh.geometry.dispose();
            W.mesh.geometry = geo;
        } else {
            W.mesh = new THREE.Mesh(geo, W.mat);
            W.mesh.castShadow = false;
            W.mesh.receiveShadow = false;
            W.mesh.frustumCulled = false;
        }
    }
    if (W.mesh.parent !== sc) sc.add(W.mesh);          // اگر صحنه یا لایه عوض شد
    W.mesh.visible = obj.isVisible() && target.isVisible();
}
};
gdjs.evtsExt__Wire3D__Wire.Wire.prototype.doStepPostEventsContext.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{

gdjs.copyArray(eventsFunctionContext.getObjects("Object"), gdjs.evtsExt__Wire3D__Wire.Wire.prototype.doStepPostEventsContext.GDObjectObjects1);

const objects = gdjs.evtsExt__Wire3D__Wire.Wire.prototype.doStepPostEventsContext.GDObjectObjects1;
gdjs.evtsExt__Wire3D__Wire.Wire.prototype.doStepPostEventsContext.userFunc0x1ee81e8(runtimeScene, objects, eventsFunctionContext);

}


};

gdjs.evtsExt__Wire3D__Wire.Wire.prototype.doStepPostEvents = function(parentEventsFunctionContext) {

var that = this;
var runtimeScene = this._runtimeScene;
let scopeInstanceContainer = null;
var thisObjectList = [this.owner];
var Object = Hashtable.newFrom({Object: thisObjectList});
var Behavior = this.name;
var eventsFunctionContext = {
  _objectsMap: {
"Object": Object
},
  _objectArraysMap: {
"Object": thisObjectList
},
  _behaviorNamesMap: {
"Behavior": Behavior
},
  globalVariablesForExtension: runtimeScene.getGame().getVariablesForExtension("Wire3D"),
  sceneVariablesForExtension: runtimeScene.getScene().getVariablesForExtension("Wire3D"),
  localVariables: [],
  getObjects: function(objectName) {
    return eventsFunctionContext._objectArraysMap[objectName] || [];
  },
  getObjectsLists: function(objectName) {
    return eventsFunctionContext._objectsMap[objectName] || null;
  },
  getBehaviorName: function(behaviorName) {
    return eventsFunctionContext._behaviorNamesMap[behaviorName] || behaviorName;
  },
  createObject: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    if (objectsList) {
      const object = parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
        parentEventsFunctionContext.createObject(objectsList.firstKey()) :
        runtimeScene.createObject(objectsList.firstKey());
      if (object) {
        objectsList.get(objectsList.firstKey()).push(object);
        if (!(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName))) {
          eventsFunctionContext._objectArraysMap[objectName].push(object);
        }
      }
      return object;
    }
    return null;
  },
  getInstancesCountOnScene: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    let count = 0;
    if (objectsList) {
      for(const objectName in objectsList.items)
        count += parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
parentEventsFunctionContext.getInstancesCountOnScene(objectName) :
        runtimeScene.getInstancesCountOnScene(objectName);
    }
    return count;
  },
  getLayer: function(layerName) {
    return runtimeScene.getLayer(layerName);
  },
  getArgument: function(argName) {
    return "";
  },
  getOnceTriggers: function() { return that._onceTriggers; }
};

gdjs.evtsExt__Wire3D__Wire.Wire.prototype.doStepPostEventsContext.GDObjectObjects1.length = 0;

gdjs.evtsExt__Wire3D__Wire.Wire.prototype.doStepPostEventsContext.eventsList0(runtimeScene, eventsFunctionContext);
gdjs.evtsExt__Wire3D__Wire.Wire.prototype.doStepPostEventsContext.GDObjectObjects1.length = 0;


return;
}

gdjs.evtsExt__Wire3D__Wire.Wire.prototype.doStepPreEvents = function() {
  this._onceTriggers.startNewFrame();
};


gdjs.registerBehavior("Wire3D::Wire", gdjs.evtsExt__Wire3D__Wire.Wire);
