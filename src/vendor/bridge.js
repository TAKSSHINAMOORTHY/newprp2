// Interop for the planet renderer’s bundled dependencies.
import React from "react";
import * as jsx from "react/jsx-runtime";
export { create as n, createStore as r } from "zustand";
export const i = () => React;
export const t = () => jsx;
export function a(init) {
  let module;
  return () => {
    if (!module) {
      module = { exports: {} };
      init(module.exports, module);
    }
    return module.exports;
  };
}
export function o(exports) {
  const module = { [Symbol.toStringTag]: "Module" };
  for (const [name, get] of Object.entries(exports))
    Object.defineProperty(module, name, { get, enumerable: true });
  return module;
}
export function s(value, wrap) {
  if (!wrap && value?.__esModule) return value;
  const namespace = { default: value };
  for (const key of Object.getOwnPropertyNames(value ?? {})) {
    if (key !== "default")
      Object.defineProperty(namespace, key, {
        get: () => value[key],
        enumerable: true,
      });
  }
  return namespace;
}
