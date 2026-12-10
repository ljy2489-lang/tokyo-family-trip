// 제주 앱의 메모리 폴백 패턴을 재사용. 호텔별 저장 공간을 분리한다.
export function createStore(variant){
 const prefix=`tokyofamily:${variant}:v1:`,memory={};let ok=true;
 try{localStorage.setItem(prefix+'probe','1');localStorage.removeItem(prefix+'probe');}catch{ok=false;}
 return{get ok(){return ok;},get(key,fallback){if(key in memory)return memory[key];try{const raw=ok?localStorage.getItem(prefix+key):null;return raw===null?fallback:JSON.parse(raw);}catch{return fallback;}},set(key,value){memory[key]=value;try{if(ok)localStorage.setItem(prefix+key,JSON.stringify(value));}catch{ok=false;}}};
}
