let globalVerbose = false;
let globalYes = false;
let quirkQwen36StripTrailingColon = false;

export function setVerbose(v: boolean) {
  globalVerbose = v;
}

export function isVerbose() {
  return globalVerbose;
}

export function setYes(v: boolean) {
  globalYes = v;
}

export function isYes() {
  return globalYes;
}

export function setQuirkQwen36StripTrailingColon(v: boolean) {
  quirkQwen36StripTrailingColon = v;
}

export function isQuirkQwen36StripTrailingColon() {
  return quirkQwen36StripTrailingColon;
}
