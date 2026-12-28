// Multi-element layering on one storefront photo: snapshot, restore, and render stack.
import { getType, categoryOf, defaultOptions, cleanOptions, aspectFor } from "./catalog.js";
import { quadSizeInches } from "./geometry.js";

let nextId = 1;

export function newElementId() {
  return `el-${nextId++}`;
}

/** Capture the active placement from editor state into a plain serializable layer. */
export function snapshotFromState(state) {
  if (!state.sign || !state.quad) return null;
  const type = getType(state.typeId);
  return {
    id: state.activeLayerId || newElementId(),
    typeId: state.typeId,
    typeOptions: structuredClone(state.typeOptions[type.id] || defaultOptions(type)),
    signMode: state.signMode,
    sign: state.sign,
    art: state.art,
    textValue: state.signMode === "text" ? (state._signText ?? "") : "",
    font: state._signFont || "sans",
    colors: state._lineColors || ["#ffffff"],
    quad: state.quad.map(p => ({ ...p })),
    quadEdited: state.quadEdited,
    opacity: state.opacity,
    cover: state.cover ? { quad: state.cover.quad.map(p => ({ ...p })), color: [...state.cover.color], auto: state.cover.auto } : null,
  };
}

export function applyLayerToState(state, layer) {
  if (!layer) return;
  state.typeId = layer.typeId;
  state.typeOptions[layer.typeId] = structuredClone(layer.typeOptions);
  state.signMode = layer.signMode;
  state.sign = layer.sign;
  state.art = layer.art;
  state.quad = layer.quad.map(p => ({ ...p }));
  state.quadEdited = layer.quadEdited;
  state.opacity = layer.opacity;
  state.cover = layer.cover ? { quad: layer.cover.quad.map(p => ({ ...p })), color: [...layer.cover.color], auto: layer.cover.auto } : null;
  state.activeLayerId = layer.id;
  state._signText = layer.textValue;
  state._signFont = layer.font;
  state._lineColors = layer.colors?.length ? [...layer.colors] : ["#ffffff"];
}

export function layerSceneSize(layer, pxPerInch) {
  if (!layer.quad || !pxPerInch) return null;
  return quadSizeInches(layer.quad, pxPerInch);
}

/** All layers to draw, bottom to top, including the active edit target when it has art. */
export function layersToRender(state) {
  const out = [...(state.layers || [])];
  const active = snapshotFromState(state);
  if (active) {
    const idx = out.findIndex(l => l.id === active.id);
    if (idx >= 0) out[idx] = active;
    else out.push(active);
  }
  return out;
}

export function layerDescriptor(layer, pxPerInch) {
  const type = getType(layer.typeId);
  const sizeIn = pxPerInch > 0 && layer.quad ? quadSizeInches(layer.quad, pxPerInch) : null;
  if (!sizeIn && layer.quad) {
    const aspect = aspectFor(type, layer.art, layer.typeOptions);
    return { type, options: layer.typeOptions, art: layer.art, quad: layer.quad, opacity: layer.opacity, sizeIn: { width: 96, height: 96 * aspect } };
  }
  return {
    type,
    options: cleanOptions(type, layer.typeOptions) || layer.typeOptions,
    art: layer.art,
    quad: layer.quad,
    opacity: layer.opacity,
    sizeIn: sizeIn ? { width: sizeIn.width, height: sizeIn.height } : null,
  };
}

export function summarizeLayers(layers) {
  return layers.map(l => {
    const type = getType(l.typeId);
    const cat = categoryOf(type);
    return `${cat.label}: ${type.name}`;
  });
}