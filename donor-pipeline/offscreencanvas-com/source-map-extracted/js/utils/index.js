export function bindAll(self, toBind) {
  const l = toBind.length;

  for (let i = 0; i < l; i += 1) {
    self[toBind[i]] = self[toBind[i]].bind(self);
  }
}

export function isInteractableTarget(target) {
	switch (target.tagName) {
		case "A":
		case "INPUT":
		case "BUTTON":
			return true;
	}
	return false;
}

export function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

export function length(x,y){
  return Math.sqrt(x * x + y * y)
}

// Supports   (0, 10, 8) -> 0.8
// As well as (10, 0, 8) -> 0.2
export function linearMap(min,max,val){
  let localMin = Math.min(min,max)
  let localMax = Math.max(min,max)
  return (clamp(val, localMin, localMax) - min) / (max - min);
}
