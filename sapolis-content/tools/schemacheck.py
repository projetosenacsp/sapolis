# -*- coding: utf-8 -*-
"""Validador mínimo de JSON Schema (subconjunto usado em ../schema): type, required, properties,
items, enum, const, pattern, minimum/maximum, minItems/maxItems, allOf com if/then. Sem dependências."""
import re

TYPES = {"object": dict, "array": list, "string": str, "boolean": bool, "null": type(None)}

def _is(v, t):
    if t == "integer": return isinstance(v, int) and not isinstance(v, bool)
    if t == "number": return isinstance(v, (int, float)) and not isinstance(v, bool)
    return isinstance(v, TYPES[t])

def errors(v, s, path="$"):
    out = []
    t = s.get("type")
    if t is not None:
        ts = t if isinstance(t, list) else [t]
        if not any(_is(v, x) for x in ts): return [f"{path}: tipo {type(v).__name__}, esperado {ts}"]
    if "enum" in s and v not in s["enum"]: out.append(f"{path}: valor {v!r} fora de {s['enum']}")
    if "const" in s and v != s["const"]: out.append(f"{path}: esperado {s['const']!r}")
    if isinstance(v, str) and "pattern" in s and not re.search(s["pattern"], v): out.append(f"{path}: {v!r} não segue o padrão")
    if isinstance(v, (int, float)) and not isinstance(v, bool):
        if "minimum" in s and v < s["minimum"]: out.append(f"{path}: menor que {s['minimum']}")
        if "maximum" in s and v > s["maximum"]: out.append(f"{path}: maior que {s['maximum']}")
    if isinstance(v, list):
        if "minItems" in s and len(v) < s["minItems"]: out.append(f"{path}: menos de {s['minItems']} itens")
        if "maxItems" in s and len(v) > s["maxItems"]: out.append(f"{path}: mais de {s['maxItems']} itens")
        if "items" in s:
            for i, x in enumerate(v): out += errors(x, s["items"], f"{path}[{i}]")
    if isinstance(v, dict):
        for k in s.get("required", []):
            if k not in v: out.append(f"{path}: campo obrigatório ausente: {k}")
        for k, sub in s.get("properties", {}).items():
            if k in v: out += errors(v[k], sub, f"{path}.{k}")
    for sub in s.get("allOf", []):
        if "if" in sub:
            if not errors(v, sub["if"], path): out += errors(v, sub.get("then", {}), path)
        else:
            out += errors(v, sub, path)
    return out
