var e=(e,t)=>()=>(e&&(t=e(e=0)),t),t=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function n(e,t){let n=e.value.trim(),r=e.name;if(e.required&&(e.type===`checkbox`?!e.checked:!n))return e.type===`checkbox`?`Please agree to be contacted about your application.`:`Please complete this field.`;if(!n||e.type===`checkbox`)return``;let i=e.maxLength>0?e.maxLength:200;if(Array.from(n).length>i)return`Please use no more than ${i} characters.`;if(r!==`message`&&/[\u0000-\u001f\u007f]/u.test(n))return`Please enter this field on a single line.`;if(r===`email`&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(n))return`Please enter a valid email address.`;if(r===`phone`){let e=n.replace(/\D/g,``);if(!/^\+?[0-9() .-]+$/.test(n)||e.length<7||e.length>15||/^0+$/.test(e))return`Enter a phone number containing 7 to 15 digits, with an optional leading +.`}return e.tagName===`SELECT`&&![...e.options].some(e=>e.value===n)?`Please select a valid option.`:``}function r(e){let t=e.elements.namedItem(`formType`).value;for(let r of e.querySelectorAll(`input:not([type="hidden"]), select, textarea`))r.name!==`website`&&(r.type!==`checkbox`&&(r.value=r.value.trim()),r.setCustomValidity(n(r,t)));return e.reportValidity()}function i(e){let t=e.querySelector(`[data-captcha-image]`),n=new URL(t.dataset.captchaSrc,window.location.href),r=Array.from(crypto.getRandomValues(new Uint8Array(16)),e=>e.toString(16).padStart(2,`0`)).join(``);n.searchParams.set(`id`,r),e.querySelector(`[name="captchaId"]`).value=r,t.dataset.ready=`false`,n.searchParams.set(`refresh`,`${Date.now()}-${Math.random()}`),e.querySelector(`[name="captcha"]`).value=``,e.querySelector(`[data-captcha-error]`).textContent=``,t.src=n.href}function a(){document.querySelectorAll(`[data-email-form]`).forEach(e=>{e.querySelector(`[name="captchaId"]`).value||i(e)})}function o(e){let t=`https://webto.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8&orgId=00DdN00000f3iwB`;if(!e||e.action!==t||!e.fields||typeof e.fields!=`object`||Array.isArray(e.fields)||Object.values(e.fields).some(e=>typeof e!=`string`))throw Error(`Unable to connect to the enquiry service. Please try again later.`);let n=document.createElement(`form`);n.method=`POST`,n.action=t,n.acceptCharset=`UTF-8`,n.hidden=!0;for(let[t,r]of Object.entries(e.fields)){let e=document.createElement(`input`);e.type=`hidden`,e.name=t,e.value=r,n.appendChild(e)}document.body.appendChild(n);try{HTMLFormElement.prototype.submit.call(n)}catch(e){throw n.remove(),e}}function s(){document.addEventListener(`input`,e=>{let t=e.target;t.closest(`[data-email-form]`)&&typeof t.setCustomValidity==`function`&&t.setCustomValidity(``)}),document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-captcha-refresh]`);t&&t.closest(`form`).dataset.submitting!==`true`&&i(t.closest(`form`))}),document.addEventListener(`error`,e=>{e.target instanceof HTMLImageElement&&e.target.matches(`[data-captcha-image]`)&&(e.target.dataset.ready=`false`,e.target.closest(`form`).querySelector(`[data-captcha-error]`).textContent=`Security code could not load. Select the refresh icon to retry, or email marketing@eaplworld.com.`)},!0),document.addEventListener(`load`,e=>{e.target instanceof HTMLImageElement&&e.target.matches(`[data-captcha-image]`)&&(e.target.dataset.ready=`true`,e.target.closest(`form`).querySelector(`[data-captcha-error]`).textContent=``)},!0),document.addEventListener(`submit`,async e=>{let t=e.target;if(!(t instanceof HTMLFormElement)||!t.matches(`[data-email-form]`)||(e.preventDefault(),t.dataset.submitting===`true`||!r(t)))return;if(t.querySelector(`[data-captcha-image]`).dataset.ready!==`true`){t.querySelector(`[data-captcha-error]`).textContent=`Wait for the security code to load, or select refresh to retry.`;return}let n=t.querySelector(`[data-form-status]`),a=t.querySelector(`[type="submit"]`),s=a.innerHTML,c=new FormData(t);t.dataset.submitting=`true`,t.setAttribute(`aria-busy`,`true`),a.disabled=!0,a.textContent=`Sending…`,n.textContent=`Sending your enquiry…`,n.dataset.state=`pending`;try{let e=await fetch(t.action,{method:`POST`,body:c,headers:{Accept:`application/json`}}),r=await e.json();if(!e.ok||r.ok!==!0)throw Error(r.message||`Unable to submit. Please try again later.`);if(r.next!==`salesforce`)throw Error(`The enquiry service is outdated. Please refresh the page and try again.`);n.textContent=`Connecting to submit your enquiry…`,n.dataset.state=`pending`,o(r.submission)}catch(e){n.textContent=e instanceof SyntaxError||e instanceof TypeError?`Unable to reach the enquiry service. Please try again later or email marketing@eaplworld.com.`:e.message,n.dataset.state=`error`}finally{i(t),delete t.dataset.submitting,t.removeAttribute(`aria-busy`),a.disabled=!1,a.innerHTML=s}})}var c=e((()=>{}));function l(e,t,n){return Math.max(e,Math.min(t,n))}function u(e,t,n){return(1-n)*e+n*t}function d(e,t,n,r){return u(e,t,1-Math.exp(-n*r))}function f(e,t){return(e%t+t)%t}function p(e,t){let n;return function(...r){clearTimeout(n),n=setTimeout(()=>{n=void 0,e.apply(this,r)},t)}}function m(e,t){return e===1?y:e===2?t:1}var h,g,_,v,y,b,x,S,C,w=e((()=>{h=`1.3.23`,g=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(e){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=e;let n=l(0,this.currentTime/this.duration,1);t=n>=1;let r=t?1:this.easing(n);this.value=this.from+(this.to-this.from)*r}else this.lerp?(this.value=d(this.value,this.to,this.lerp*60,e),Math.round(this.value)===Math.round(this.to)&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(e,t,{lerp:n,duration:r,easing:i,onStart:a,onUpdate:o}){this.from=this.value=e,this.to=t,this.lerp=n,this.duration=r,this.easing=i,this.currentTime=0,this.isRunning=!0,a?.(),this.onUpdate=o}},_=class{width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(e,t,{autoResize:n=!0,debounce:r=250}={}){this.wrapper=e,this.content=t,n&&(this.debouncedResize=p(this.resize,r),this.wrapper instanceof Window?window.addEventListener(`resize`,this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener(`resize`,this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},v=class{events={};emit(e,...t){let n=this.events[e]||[];for(let e=0,r=n.length;e<r;e++)n[e]?.(...t)}on(e,t){return this.events[e]?this.events[e].push(t):this.events[e]=[t],()=>{this.events[e]=this.events[e]?.filter(e=>t!==e)}}off(e,t){this.events[e]=this.events[e]?.filter(e=>t!==e)}destroy(){this.events={}}},y=100/6,b={passive:!1},x=class{touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new v;constructor(e,t={wheelMultiplier:1,touchMultiplier:1}){this.element=e,this.options=t,window.addEventListener(`resize`,this.onWindowResize),this.onWindowResize(),this.element.addEventListener(`wheel`,this.onWheel,b),this.element.addEventListener(`touchstart`,this.onTouchStart,b),this.element.addEventListener(`touchmove`,this.onTouchMove,b),this.element.addEventListener(`touchend`,this.onTouchEnd,b)}on(e,t){return this.emitter.on(e,t)}destroy(){this.emitter.destroy(),window.removeEventListener(`resize`,this.onWindowResize),this.element.removeEventListener(`wheel`,this.onWheel,b),this.element.removeEventListener(`touchstart`,this.onTouchStart,b),this.element.removeEventListener(`touchmove`,this.onTouchMove,b),this.element.removeEventListener(`touchend`,this.onTouchEnd,b)}onTouchStart=e=>{let{clientX:t,clientY:n}=e.targetTouches?e.targetTouches[0]:e;this.touchStart.x=t,this.touchStart.y=n,this.lastDelta={x:0,y:0},this.emitter.emit(`scroll`,{deltaX:0,deltaY:0,event:e})};onTouchMove=e=>{let{clientX:t,clientY:n}=e.targetTouches?e.targetTouches[0]:e,r=-(t-this.touchStart.x)*this.options.touchMultiplier,i=-(n-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=n,this.lastDelta={x:r,y:i},this.emitter.emit(`scroll`,{deltaX:r,deltaY:i,event:e})};onTouchEnd=e=>{this.emitter.emit(`scroll`,{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:e})};onWheel=e=>{let{deltaX:t,deltaY:n,deltaMode:r}=e,i=m(r,this.window.width),a=m(r,this.window.height);t*=i,n*=a,t*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit(`scroll`,{deltaX:t,deltaY:n,event:e})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},S=e=>Math.min(1,1.001-2**(-10*e)),C=class{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;isTouching;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new g;emitter=new v;dimensions;virtualScroll;constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:n=e,smoothWheel:r=!0,syncTouch:i=!1,syncTouchLerp:a=.075,touchInertiaExponent:o=1.7,duration:s,easing:c,lerp:l=.1,infinite:u=!1,orientation:d=`vertical`,gestureOrientation:f=d===`horizontal`?`both`:`vertical`,touchMultiplier:p=1,wheelMultiplier:m=1,autoResize:g=!0,prevent:v,virtualScroll:y,overscroll:b=!0,autoRaf:C=!1,anchors:w=!1,autoToggle:T=!1,allowNestedScroll:E=!1,__experimental__naiveDimensions:D=!1,naiveDimensions:O=D,stopInertiaOnNavigate:k=!1}={}){window.lenisVersion=h,window.lenis||(window.lenis={}),window.lenis.version=h,d===`horizontal`&&(window.lenis.horizontal=!0),i===!0&&(window.lenis.touch=!0),(!e||e===document.documentElement)&&(e=window),typeof s==`number`&&typeof c!=`function`?c=S:typeof c==`function`&&typeof s!=`number`&&(s=1),this.options={wrapper:e,content:t,eventsTarget:n,smoothWheel:r,syncTouch:i,syncTouchLerp:a,touchInertiaExponent:o,duration:s,easing:c,lerp:l,infinite:u,gestureOrientation:f,orientation:d,touchMultiplier:p,wheelMultiplier:m,autoResize:g,prevent:v,virtualScroll:y,overscroll:b,autoRaf:C,anchors:w,autoToggle:T,allowNestedScroll:E,naiveDimensions:O,stopInertiaOnNavigate:k},this.dimensions=new _(e,t,{autoResize:g}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener(`scroll`,this.onNativeScroll),this.options.wrapper.addEventListener(`scrollend`,this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener(`click`,this.onClick),this.options.wrapper.addEventListener(`pointerdown`,this.onPointerDown),this.virtualScroll=new x(n,{touchMultiplier:p,wheelMultiplier:m}),this.virtualScroll.on(`scroll`,this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener(`transitionend`,this.onTransitionEnd)),this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))}destroy(){this.emitter.destroy(),this.options.wrapper.removeEventListener(`scroll`,this.onNativeScroll),this.options.wrapper.removeEventListener(`scrollend`,this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener(`pointerdown`,this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener(`click`,this.onClick),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}onScrollEnd=e=>{e instanceof CustomEvent||(this.isScrolling===`smooth`||this.isScrolling===!1)&&e.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent(`scrollend`,{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let e=this.isHorizontal?`overflow-x`:`overflow-y`;return getComputedStyle(this.rootElement)[e]}checkOverflow(){[`hidden`,`clip`].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=e=>{e.propertyName?.includes(`overflow`)&&e.target===this.rootElement&&this.checkOverflow()};setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:`instant`}):this.options.wrapper.scrollTo({top:e,behavior:`instant`})}onClick=e=>{let t=e.composedPath().filter(e=>e instanceof HTMLAnchorElement&&e.href).map(e=>new URL(e.href)),n=new URL(window.location.href);if(this.options.anchors){let e=t.find(e=>n.host===e.host&&n.pathname===e.pathname&&e.hash);if(e){let t=typeof this.options.anchors==`object`&&this.options.anchors?this.options.anchors:void 0,n=`#${e.hash.split(`#`)[1]}`;this.scrollTo(n,t);return}}if(this.options.stopInertiaOnNavigate&&t.some(e=>n.host===e.host&&n.pathname!==e.pathname)){this.reset();return}};onPointerDown=e=>{e.button===1&&this.reset()};onVirtualScroll=e=>{if(typeof this.options.virtualScroll==`function`&&this.options.virtualScroll(e)===!1)return;let{deltaX:t,deltaY:n,event:r}=e;if(this.emitter.emit(`virtual-scroll`,{deltaX:t,deltaY:n,event:r}),r.ctrlKey||r.lenisStopPropagation)return;let i=r.type.includes(`touch`),a=r.type.includes(`wheel`);this.isTouching=r.type===`touchstart`||r.type===`touchmove`;let o=t===0&&n===0;if(this.options.syncTouch&&i&&r.type===`touchstart`&&o&&!this.isStopped&&!this.isLocked){this.reset();return}let s=this.options.gestureOrientation===`vertical`&&n===0||this.options.gestureOrientation===`horizontal`&&t===0;if(o||s)return;let c=r.composedPath();c=c.slice(0,c.indexOf(this.rootElement));let l=this.options.prevent,u=Math.abs(t)>=Math.abs(n)?`horizontal`:`vertical`;if(c.find(e=>e instanceof HTMLElement&&(typeof l==`function`&&l?.(e)||e.hasAttribute?.(`data-lenis-prevent`)||u===`vertical`&&e.hasAttribute?.(`data-lenis-prevent-vertical`)||u===`horizontal`&&e.hasAttribute?.(`data-lenis-prevent-horizontal`)||i&&e.hasAttribute?.(`data-lenis-prevent-touch`)||a&&e.hasAttribute?.(`data-lenis-prevent-wheel`)||this.options.allowNestedScroll&&this.hasNestedScroll(e,{deltaX:t,deltaY:n}))))return;if(this.isStopped||this.isLocked){r.cancelable&&r.preventDefault();return}if(!(this.options.syncTouch&&i||this.options.smoothWheel&&a)){this.isScrolling=`native`,this.animate.stop(),r.lenisStopPropagation=!0;return}let d=n;this.options.gestureOrientation===`both`?d=Math.abs(n)>Math.abs(t)?n:t:this.options.gestureOrientation===`horizontal`&&(d=t),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&n>0||this.animatedScroll===this.limit&&n<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();let f=i&&this.options.syncTouch,p=i&&r.type===`touchend`;p&&(d=Math.sign(d)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+d,{programmatic:!1,...f?{lerp:p?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit(`scroll`,this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling===`native`){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling=`native`),this.emit(),this.velocity!==0&&(this._resetVelocityTimeout=setTimeout(()=>{this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()},400))}};reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty(`overflow`);return}this.internalStart()}}internalStart(){this.isStopped&&(this.reset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty(`overflow`,`clip`);return}this.internalStop()}}internalStop(){this.isStopped||(this.reset(),this.isStopped=!0,this.emit())}raf=e=>{let t=e-(this.time||e);this.time=e,this.animate.advance(t*.001),this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))};scrollTo(e,{offset:t=0,immediate:n=!1,lock:r=!1,programmatic:i=!0,lerp:a=i?this.options.lerp:void 0,duration:o=i?this.options.duration:void 0,easing:s=i?this.options.easing:void 0,onStart:c,onComplete:u,force:d=!1,userData:f}={}){if((this.isStopped||this.isLocked)&&!d)return;let p=e,m=t;if(typeof p==`string`&&[`top`,`left`,`start`,`#`].includes(p))p=0;else if(typeof p==`string`&&[`bottom`,`right`,`end`].includes(p))p=this.limit;else{let e=null;if(typeof p==`string`?(e=document.querySelector(p),e||(p===`#top`?p=0:console.warn(`Lenis: Target not found`,p))):p instanceof HTMLElement&&p?.nodeType&&(e=p),e){if(this.options.wrapper!==window){let e=this.rootElement.getBoundingClientRect();m-=this.isHorizontal?e.left:e.top}let t=e.getBoundingClientRect(),n=getComputedStyle(e),r=this.isHorizontal?Number.parseFloat(n.scrollMarginLeft):Number.parseFloat(n.scrollMarginTop),i=getComputedStyle(this.rootElement),a=this.isHorizontal?Number.parseFloat(i.scrollPaddingLeft):Number.parseFloat(i.scrollPaddingTop);p=(this.isHorizontal?t.left:t.top)+this.animatedScroll-(Number.isNaN(r)?0:r)-(Number.isNaN(a)?0:a)}}if(typeof p==`number`){if(p+=m,this.options.infinite){if(i){this.targetScroll=this.animatedScroll=this.scroll;let e=p-this.animatedScroll;e>this.limit/2?p-=this.limit:e<-this.limit/2&&(p+=this.limit)}}else p=l(0,p,this.limit);if(p===this.targetScroll){c?.(this),u?.(this);return}if(this.userData=f??{},n){this.animatedScroll=this.targetScroll=p,this.setScroll(this.scroll),this.reset(),this.preventNextNativeScrollEvent(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}i||(this.targetScroll=p),typeof o==`number`&&typeof s!=`function`?s=S:typeof s==`function`&&typeof o!=`number`&&(o=1),this.animate.fromTo(this.animatedScroll,p,{duration:o,easing:s,lerp:a,onStart:()=>{r&&(this.isLocked=!0),this.isScrolling=`smooth`,c?.(this)},onUpdate:(e,t)=>{this.isScrolling=`smooth`,this.lastVelocity=this.velocity,this.velocity=e-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=e,this.setScroll(this.scroll),i&&(this.targetScroll=e),t||this.emit(),t&&(this.reset(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}})}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}hasNestedScroll(e,{deltaX:t,deltaY:n}){let r=Date.now();e._lenis||={};let i=e._lenis,a,o,s,c,l,u,d,f,p,m;if(r-(i.time??0)>2e3){i.time=Date.now();let t=window.getComputedStyle(e);if(i.computedStyle=t,a=[`auto`,`overlay`,`scroll`].includes(t.overflowX),o=[`auto`,`overlay`,`scroll`].includes(t.overflowY),l=[`auto`].includes(t.overscrollBehaviorX),u=[`auto`].includes(t.overscrollBehaviorY),i.hasOverflowX=a,i.hasOverflowY=o,!(a||o))return!1;d=e.scrollWidth,f=e.scrollHeight,p=e.clientWidth,m=e.clientHeight,s=d>p,c=f>m,i.isScrollableX=s,i.isScrollableY=c,i.scrollWidth=d,i.scrollHeight=f,i.clientWidth=p,i.clientHeight=m,i.hasOverscrollBehaviorX=l,i.hasOverscrollBehaviorY=u}else s=i.isScrollableX,c=i.isScrollableY,a=i.hasOverflowX,o=i.hasOverflowY,d=i.scrollWidth,f=i.scrollHeight,p=i.clientWidth,m=i.clientHeight,l=i.hasOverscrollBehaviorX,u=i.hasOverscrollBehaviorY;if(!(a&&s||o&&c))return!1;let h=Math.abs(t)>=Math.abs(n)?`horizontal`:`vertical`,g,_,v,y,b,x;if(h===`horizontal`)g=Math.round(e.scrollLeft),_=d-p,v=t,y=a,b=s,x=l;else if(h===`vertical`)g=Math.round(e.scrollTop),_=f-m,v=n,y=o,b=c,x=u;else return!1;return!x&&(g>=_||g<=0)?!0:(v>0?g<_:g>0)&&y&&b}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?`x`:`y`]}get isHorizontal(){return this.options.orientation===`horizontal`}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?f(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling===`smooth`}get className(){let e=`lenis`;return this.options.autoToggle&&(e+=` lenis-autoToggle`),this.isStopped&&(e+=` lenis-stopped`),this.isLocked&&(e+=` lenis-locked`),this.isScrolling&&(e+=` lenis-scrolling`),this.isScrolling===`smooth`&&(e+=` lenis-smooth`),e}updateClassName(){this.cleanUpClassName(),this.className.split(` `).forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e===`lenis`||e.startsWith(`lenis-`))&&this.rootElement.classList.remove(e)}}})),T=e((()=>{}));function E(){let e=document.querySelector(`[data-layout-header]`),t=document.querySelector(`[data-layout-footer]`);e&&(e.outerHTML=N),t&&(t.outerHTML=P)}var D,O,k,A,j,M,N,P,F=e((()=>{T(),D=`/eastman/`,O=e=>`${D}${e}`,k=(e=``)=>`${D}${e.replace(/^([^?#]+)/,e=>`${e.replace(/\.html$|\/$/,``)}/`)}`,A=new URL(`/eastman/assets/footer-logo-new-nKpyO-tI.svg`,``+import.meta.url).href,j=new URL(`/eastman/assets/eastman-logo-new-0kuM3bB_.svg`,``+import.meta.url).href,M={facebook:new URL(`/eastman/assets/facebook-BqE2A-E1.svg`,``+import.meta.url).href,instagram:new URL(`/eastman/assets/instagram-k1mMKbsg.svg`,``+import.meta.url).href,linkedin:new URL(`/eastman/assets/linkedin_icn-Dk5wg_if.svg`,``+import.meta.url).href,twitter:new URL(`/eastman/assets/twitter-D059WXAu.svg`,``+import.meta.url).href,youtube:new URL(`/eastman/assets/youtube_icn-BtngQrcT.svg`,``+import.meta.url).href},N=`
  <header class="site-header" data-header>
    <a class="brand" href="${k()}" aria-label="Eastman home">
      <img src="${A}" alt="Eastman" />
    </a>

    <div class="header-nav-stack">
      <nav class="utility-nav" aria-label="Utility navigation">
        <a href="https://www.eastmanassure.com" target="_blank" rel="noopener noreferrer" aria-label="Eastman Assure Service">Eastman Assure Service</a>
        <a href="https://jrseastman.com" target="_blank" rel="noopener noreferrer" aria-label="About JRS Eastman Group">About JRS Eastman Group</a>
        <a href="${k(`partner-with-us`)}">Partner With Us</a>
        <a href="${k(`contact-us`)}">Contact us</a>
      </nav>

      <nav class="desktop-nav" aria-label="Primary navigation">
        <button type="button" data-desktop-trigger="about" aria-expanded="false">About Us<img src="${O(`images/nav-chevron.svg`)}" alt="" class="nav-chevron" /></button>
        <button type="button" data-desktop-trigger="research" data-nav-href="${k(`research-development/?tab=tubular#focus-areas`)}" aria-expanded="false">Research &amp; Development<img src="${O(`images/nav-chevron.svg`)}" alt="" class="nav-chevron" /></button>
        <button type="button" data-desktop-trigger="manufacturing" aria-expanded="false">Manufacturing Infrastructure<img src="${O(`images/nav-chevron.svg`)}" alt="" class="nav-chevron" /></button>
        <button type="button" data-desktop-trigger="businesses" aria-expanded="false">Our Businesses<img src="${O(`images/nav-chevron.svg`)}" alt="" class="nav-chevron" /></button>
        <button type="button" data-desktop-trigger="product-segments" aria-expanded="false">Product Segments<img src="${O(`images/nav-chevron.svg`)}" alt="" class="nav-chevron" /></button>
        <button type="button" data-desktop-trigger="brands" aria-expanded="false">Our Brands<img src="${O(`images/nav-chevron.svg`)}" alt="" class="nav-chevron" /></button>
        <button type="button" data-desktop-trigger="resources" aria-expanded="false">Resources<img src="${O(`images/nav-chevron.svg`)}" alt="" class="nav-chevron" /></button>
        <a href="${k(`life-at-eastman`)}">Life@Eastman</a>
      </nav>
    </div>

    <div class="header-actions">
      <a class="phone-link" href="tel:18004198610" aria-label="Call Eastman">
        <img src="${O(`images/phone-icon.svg`)}" alt="" class="phone-icon" />
        1800 419 8610
      </a>
      <a class="trade-chip" href="${k(`contact-us`)}">Trade Enquiry</a>
    </div>

    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu" data-menu-toggle>
      <img src="${O(`images/menu-icon.svg`)}" alt="" />
      <span></span><span></span><span></span>
    </button>

    <div class="desktop-mega-menu" data-desktop-menu>
      <section class="mega-panel mega-panel--card" data-desktop-panel="about" aria-label="About Us submenu">
        <!-- <h2>Company</h2> -->
        <!--<a class="is-current" href="${k(`about-us`)}">Overview &amp; Group Companies</a>-->
        <a href="${k(`about-us`)}">Overview &amp; Group Companies</a>
        <a href="${k(`eapl-in-numbers`)}">Eastman Auto &amp; Power in Nos.</a>
        <a href="${k(`corporate-history`)}">Corporate History</a>
        <a href="${k(`corporate-governance`)}">Corporate Governance</a>
        <!--<a href="${k(`leadership-team`)}">Leadership Team</a>
        <a href="${k(`board-committee`)}">Board Committee</a>-->
        <a href="${k(`shareholders-information`)}">Shareholder Information</a>
        <a href="https://jrseastman.com/csr" target="_blank" rel="noopener noreferrer">CSR</a>
      </section>
      <section class="mega-panel mega-panel--card" data-desktop-panel="research" aria-label="Research and Development submenu">
        <a href="${k(`research-development/?tab=tubular#focus-areas`)}">Conventional Tubular Batteries</a>
        <a href="${k(`research-development/?tab=power#focus-areas`)}">Power Electronics</a>
        <a href="${k(`research-development/?tab=lithium#focus-areas`)}">Lithium-ion Batteries</a>
        
      </section>
      <section class="mega-panel mega-panel--card" data-desktop-panel="manufacturing" aria-label="Manufacturing Infrastructure submenu">
        <!-- <h2>Manufacturing &amp; Infrastructure</h2> -->
        <a href="${k(`manufacturing-infrastructure`)}">Overview</a>
        <a href="${k(`manufacturing-infrastructure/conventional-tubular-batteries`)}">Conventional Tubular Batteries</a>
        <a href="${k(`manufacturing-infrastructure/power-electronics`)}">Power Electronics</a>
        <a href="${k(`manufacturing-infrastructure/lithium-batteries`)}">Lithium-ion Batteries</a>
        <a href="${k(`manufacturing-infrastructure/solar-panels`)}">Solar Panels</a>
      </section>
      <section class="mega-panel mega-panel--card" data-desktop-panel="businesses" aria-label="Our Businesses submenu">
        <!-- <h2>Our Businesses</h2> -->
          <a href="${k(`our-businesses`)}">Overview</a>
        <a href="${k(`our-businesses/residential-solar-with-storage`)}">Residential Solar with Storage</a>
        <a href="${k(`our-businesses/last-mile-e-mobility-solutions`)}">Last Mile E-Mobility Solutions</a>
        <a href="${k(`our-businesses/continued-energy-solutions`)}">Continued Energy Solutions</a>
        <a href="${k(`our-businesses/international-business`)}">International Business</a>
      </section>
      <section class="mega-panel mega-panel--card" data-desktop-panel="product-segments" aria-label="Product Segments submenu">
        <a href="${k(`product-segments/advanced-electronics-manufacturing`)}">Advanced Electronics Manufacturing</a>
      </section>
      <section class="mega-panel mega-panel--card" data-desktop-panel="brands" aria-label="Our Brands submenu">
        <a href="${k()}">Eastman</a>
        <a href="https://www.addotheking.com/home" target="_blank" rel="noopener noreferrer">Addo The King</a>
        <a href="https://voltsman.in/" target="_blank" rel="noopener noreferrer">Voltsman</a>
      </section>
      <section class="mega-panel mega-panel--card" data-desktop-panel="resources" aria-label="Resources submenu">
        <!-- <h2>Resources</h2> -->
        <a href="${k(`resources`)}">Overview</a>
        <a href="${k(`blog`)}">Blogs</a>
        <a href="${k(`white-papers`)}">White Papers</a>
        <a href="${k(`media-news`)}">Media</a>
        <a href="${k(`social-feed`)}">Social Feed</a>
        <a href="${k(`videos`)}">Videos</a>
      </section>
      <section class="mega-panel mega-panel--card" data-desktop-panel="life" aria-label="Life at Eastman submenu">
        <!-- <h2>Life @ Eastman</h2> -->
        <!-- <a href="${k(`#life`)}">Great Place to Work</a>
        <a href="${k(`#life`)}">Careers</a> -->
      </section>
    </div>
  </header>

  <nav class="mobile-menu" id="mobile-menu" aria-label="Mobile navigation" data-mobile-menu>
    <div class="mobile-menu-inner" data-lenis-prevent>
      <div class="mobile-nav-item">
        <button type="button" class="mobile-nav-trigger" aria-expanded="false">About Us<img src="${O(`images/nav-chevron.svg`)}" alt="" /></button>
        <div class="mobile-submenu">
          <a href="${k(`about-us`)}">Explore About Us</a>
          <h3>Company</h3>
          <a href="${k(`about-us`)}">Overview &amp; Group Companies</a>
          <a href="${k(`eapl-in-numbers`)}">Eastman in Numbers</a>
          <a href="${k(`about-us`)}">Our Values</a>
          <h3>Governance</h3>
          <a href="${k(`corporate-history`)}">Corporate History</a>
          <a href="${k(`corporate-governance`)}">Corporate Governance</a>
          <!--<a href="${k(`leadership-team`)}">Leadership Team</a>
          <a href="${k(`board-committee`)}">Board Committee</a>-->
          <a href="${k(`shareholders-information`)}">Shareholders Information</a>
        </div>
      </div>
      <div class="mobile-nav-item">
        <button type="button" class="mobile-nav-trigger" aria-expanded="false">Research &amp; Development<img src="${O(`images/nav-chevron.svg`)}" alt="" /></button>
        <div class="mobile-submenu">
          <a href="${k(`research-development/?tab=tubular#focus-areas`)}">Explore Research &amp; Development</a>
          <a href="${k(`research-development/?tab=tubular#focus-areas`)}">Conventional Tubular Batteries</a>
          <a href="${k(`research-development/?tab=power#focus-areas`)}">Power Electronics</a>
          <a href="${k(`research-development/?tab=lithium#focus-areas`)}">Lithium-Ion Batteries</a>
          
        </div>
      </div>
      <div class="mobile-nav-item">
        <button type="button" class="mobile-nav-trigger" aria-expanded="false">Manufacturing Infrastructure<img src="${O(`images/nav-chevron.svg`)}" alt="" /></button>
        <div class="mobile-submenu">
          <a href="${k(`manufacturing-infrastructure`)}">Overview</a>
          <a href="${k(`manufacturing-infrastructure/conventional-tubular-batteries`)}">Conventional Tubular Batteries</a>
          <a href="${k(`manufacturing-infrastructure/lithium-batteries`)}">Lithium-ion Batteries</a>
          <a href="${k(`manufacturing-infrastructure/power-electronics`)}">Power Electronics</a>
          <a href="${k(`manufacturing-infrastructure/solar-panels`)}">Solar Panels</a>
        </div>
      </div>
      <div class="mobile-nav-item">
        <button type="button" class="mobile-nav-trigger" aria-expanded="false">Our Businesses<img src="${O(`images/nav-chevron.svg`)}" alt="" /></button>
        <div class="mobile-submenu">
          <a href="${k(`our-businesses`)}">Overview</a>
          <a href="${k(`our-businesses/residential-solar-with-storage`)}">Residential Solar with Storage</a>
          <a href="${k(`our-businesses/last-mile-e-mobility-solutions`)}">Last Mile E-Mobility Solutions</a>
          <a href="${k(`our-businesses/continued-energy-solutions`)}">Continued Energy Solutions</a>
          <a href="${k(`our-businesses/international-business`)}">International Business</a>
        </div>
      </div>
      <div class="mobile-nav-item">
        <button type="button" class="mobile-nav-trigger" aria-expanded="false">Product Segments<img src="${O(`images/nav-chevron.svg`)}" alt="" /></button>
        <div class="mobile-submenu">
          <a href="${k(`product-segments/advanced-electronics-manufacturing`)}">Advanced Electronics Manufacturing</a>
        </div>
      </div>
      <div class="mobile-nav-item">
        <button type="button" class="mobile-nav-trigger" aria-expanded="false">Our Brands<img src="${O(`images/nav-chevron.svg`)}" alt="" /></button>
        <div class="mobile-submenu">
          <a href="${k()}">Eastman</a>
          <a href="https://www.addotheking.com/home" target="_blank" rel="noopener noreferrer">Addo The King</a>
          <a href="https://voltsman.in/" target="_blank" rel="noopener noreferrer">Voltsman</a>
        </div>
      </div>
      <div class="mobile-nav-item">
        <button type="button" class="mobile-nav-trigger" aria-expanded="false">Resources<img src="${O(`images/nav-chevron.svg`)}" alt="" /></button>
        <div class="mobile-submenu">
          <a href="${k(`resources`)}">Overview</a>
          <a href="${k(`blog`)}">Blogs</a>
          <a href="${k(`white-papers`)}">White Paper</a>
          <a href="${k(`media-news`)}">Media</a>
          <a href="${k(`videos`)}">Videos</a>
          <a href="${k(`social-feed`)}">Social Feed</a>
        </div>
      </div>
      <div class="mobile-nav-item">
        <a class="mobile-direct-link mobile-direct-link--no-arrow" href="${k(`life-at-eastman`)}">Life@Eastman</a>
        <!-- <div class="mobile-submenu">
          <a href="${k(`#life`)}">Great Place to Work</a>
          <a href="${k(`#life`)}">Careers</a>
        </div> -->
      </div>
      <div class="mobile-menu-actions">
        <a class="trade-chip" href="${k(`partner-with-us`)}">Partner With Us</a>
        <a class="phone-link" href="tel:18004198610"><img src="${O(`images/phone-icon.svg`)}" alt="" />1800 419 8610</a>
        <a class="trade-chip" href="${k(`contact-us`)}">Trade Enquiry</a>
      </div>
    </div>
  </nav>
`,P=`
  <footer class="site-footer" id="contact">
    <div class="footer-grid">
      <div class="footer-column footer-brand-column">
        <a class="footer-brand" href="${k()}" aria-label="Eastman home">
          <img src="${j}" alt="Eastman" />
        </a>
        <!-- <p class="footer-about">Eastman Auto &amp; Power Limited (EAPL) is one of India&apos;s leading energy transition companies. For over 3 decades, we have been committed to power, progress and people.</p> -->
        <section class="footer-group">
          <h3>About Us</h3>
          <a href="${k(`about-us`)}">Overview &amp; Group Companies</a>
          <a href="${k(`eapl-in-numbers`)}">Eastman Auto &amp; Power in Nos.</a>
          <a href="${k(`corporate-history`)}">Corporate History</a>
          <a href="${k(`corporate-governance`)}">Corporate Governance</a>
          <!--<a href="${k(`leadership-team`)}">Leadership Team</a>
          <a href="${k(`board-committee`)}">Board Committee</a>-->
          <a href="${k(`shareholders-information`)}">Shareholder Information</a>
          <a href="https://jrseastman.com/csr" target="_blank" rel="noopener noreferrer">CSR</a>
        </section>
      </div>
      <div class="footer-column">
        <section class="footer-group">
          <h3>Research &amp; Development</h3>
          <!--<a href="${k(`#research`)}">Overview</a>-->
          <a href="${k(`research-development/?tab=tubular#focus-areas`)}">Conventional Tubular Batteries</a>
          <a href="${k(`research-development/?tab=power#focus-areas`)}">Power Electronics</a>
          <a href="${k(`research-development/?tab=lithium#focus-areas`)}">Lithium-ion Batteries</a>
          
        </section>
        <section class="footer-group">
          <h3>Manufacturing Infrastructure</h3>
          <a href="${k(`manufacturing-infrastructure`)}">Overview</a>
          <a href="${k(`manufacturing-infrastructure/conventional-tubular-batteries`)}">Conventional Tubular Batteries</a>
          <a href="${k(`manufacturing-infrastructure/power-electronics`)}">Power Electronics</a>
          <a href="${k(`manufacturing-infrastructure/lithium-batteries`)}">Lithium-ion Batteries</a>
          <a href="${k(`manufacturing-infrastructure/solar-panels`)}">Solar Panels</a>
        </section>
      </div>
      <div class="footer-column">
        <section class="footer-group">
          <h3>Our Businesses</h3>
          <a href="${k(`our-businesses`)}">Overview</a>
          <a href="${k(`our-businesses/residential-solar-with-storage`)}">Residential Solar with Storage</a>
          <a href="${k(`our-businesses/last-mile-e-mobility-solutions`)}">Last Mile E-Mobility Solutions</a>
          <a href="${k(`our-businesses/continued-energy-solutions`)}">Continued Energy Solutions</a>
        </section>
        <section class="footer-group">
          <h3>Product Segments</h3>
          <a href="${k(`product-segments/advanced-electronics-manufacturing`)}">Advanced Electronics Manufacturing</a>
          <a href="${k(`product-segments/energy-storage`)}">Energy Storage</a>
        </section>
        <section class="footer-group">
          <a href="${k(`our-businesses/international-business`)}">International Business</a>
        </section>
        <section class="footer-group">
          <h3>Resources</h3>
          <a href="${k(`#resources`)}">Overview</a>
          <a href="${k(`#resources`)}">Blogs</a>
          <a href="${k(`#resources`)}">Whitepaper</a>
          <a href="${k(`#resources`)}">Media</a>
          <a href="${k(`#resources`)}">Social Feed</a>
          <a href="${k(`#resources`)}">Videos</a>
        </section>
      </div>
      <div class="footer-column contact-col">
        <section class="footer-group">
          <h3>Partner With Us</h3>
          <a href="${k(`partner-with-us`)}">Become a Channel Partner</a>
        </section>
        <section class="footer-group">
          <h3>Contact Us</h3>
          <h4>INDIA - Corporate</h4>
          <p class="contact-row"><img src="${O(`images/footer-location.svg`)}" alt="" />4th Floor, Quattro Tower A, Plot No. 249-E, Udyog Vihar Phase IV, Industrial Complex Dundahera, Gurgaon - 122016, Haryana, India</p>
          <p class="contact-row"><img src="${O(`images/footer-cin.svg`)}" alt="" />CIN: U51505DL2000PLC256047</p>
          <a class="contact-row" href="tel:+911244682650"><img src="${O(`images/footer-phone.svg`)}" alt="" />(0124) 4682650</a>
          <a class="contact-row" href="mailto:corporate@eaplworld.com"><img src="${O(`images/footer-email.svg`)}" alt="" />corporate@eaplworld.com</a>
        </section>
        <section class="footer-group social-group">
          <h4>Social</h4>
          <div class="socials">
            <a href="https://www.facebook.com/EastmanIndia/" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><img src="${M.facebook}" alt="" /></a>
            <a href="https://www.linkedin.com/company/eastman-auto-power-limited/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><img src="${M.linkedin}" alt="" /></a>
            <a href="https://www.instagram.com/eastman_india/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><img src="${M.instagram}" alt="" /></a>
            <a href="https://www.youtube.com/@eastmanindia/videos" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><img src="${M.youtube}" alt="" /></a>
            <!--<a href="#" aria-label="X"><img src="${M.twitter}" alt="" /></a>-->
          </div>
        </section>
      </div>
    </div>
    <div class="legal">
      <p>&copy; 2026 Eastman Auto &amp; Power Limited. All rights reserved.</p>
      <a href="${k(`privacy-policy`)}">Privacy Policy</a>
      <a href="${k(`terms-of-use`)}">Terms of Use</a>
    </div>
  </footer>
`}));function I(){let e=document.querySelector(`.blog-grid`);if(e&&!e.dataset.paginationReady){e.dataset.paginationReady=`true`;let t=[...e.querySelectorAll(`.blog-card`)],n=Math.ceil(t.length/9),r=document.createElement(`p`);r.className=`blog-pagination-summary`,r.setAttribute(`role`,`status`);let i=document.createElement(`nav`);i.className=`blog-pagination`,i.setAttribute(`aria-label`,`Blog pagination`),e.after(r,i);function a(){let e=Number(new URL(window.location.href).searchParams.get(`page`)),a=Number.isInteger(e)&&e>0?Math.min(e,Math.max(n,1)):1,o=(a-1)*9;t.forEach((e,t)=>{e.hidden=t<o||t>=o+9}),r.textContent=t.length?`Showing ${o+1}–${Math.min(o+9,t.length)} of ${t.length} articles`:`No articles available.`,i.replaceChildren(),i.hidden=n<=1;function s(e,t,{disabled:n=!1,current:r=!1}={}){let a=document.createElement(n?`span`:`a`);if(a.textContent=e,n)a.setAttribute(`aria-disabled`,`true`);else{let n=new URL(window.location.href);t===1?n.searchParams.delete(`page`):n.searchParams.set(`page`,String(t)),a.href=n.href,r&&a.setAttribute(`aria-current`,`page`),/^\d+$/.test(e)&&a.setAttribute(`aria-label`,`Page ${t}`)}i.append(a)}s(`Previous`,a-1,{disabled:a===1});for(let e=1;e<=n;e++)s(String(e),e,{current:e===a});s(`Next`,a+1,{disabled:a===n})}i.addEventListener(`click`,e=>{let t=e.target.closest(`a`);if(!t||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault(),window.history.pushState({},``,t.href),a();let n=document.querySelector(`.blog-content h2`);n.tabIndex=-1,n.focus({preventScroll:!0}),n.scrollIntoView({block:`start`})}),a()}}var L=e((()=>{})),R,z,B,V,H,U,W=e((()=>{R=[`Eastman Auto Makes Digital Leap With Amazon Tie-Up For Products`,`Powering a Greener Tomorrow: Eastman Brings Solar Energy Solutions to Amazon India`,`Redington Partners with Eastman to Expand Access to Made-in-India Solar Solutions`,`Eastman Auto & Power Ltd and Vande Bharat E-Vehicles Sign MoU for ₹50 Crore Lithium-Ion`,`Vice President Marketing and Product Strategy at Eastman Auto and Power`,`Eastman launches largest inverter battery range in India`,`Eastman Launches India's Largest Inverter Battery Range`,`Driving the Future: Eastman Auto & Power Ltd.’s EV Innovations and Strategic Plans for 2025`,`Eastman powers ahead with affordable solar solutions for Middle East`,`Eastman Auto and Power to invest up to ₹1,000 cr in capex over next three FYs: Shekhar Singal, Managing Director`,`We plan to set up 34 GW capacity by FY28, hit Rs 3,000 cr solar revenue this year itself: Shekhar Singal, MD, Eastman Auto and Power`,`दुबई में मिडिल ईस्ट एनर्जी एक्सपो की शुरुआत, ईस्टमैन ऑटो एंड पावर का एक्सपोर्ट पर फोकस ईस्टमैन के MD शेखर सिंगल से एक्सक्लूसिव बातचीत`,`Eastman Auto & Power showcases ‘Made in India’ and ‘End to End Solar Energy Products’ at Middle East Energy 2025`,`Eastman Strengthens India’s Solar Manufacturing with 800 MW Facility in Sonipat`,`Eastman Auto & Power Accelerates Its Global Energy Portfolio with New Telecom Battery & Hybrid Inverter Range`,`Eastman Launches ‘Solar Access LIB – All-in-One Inverter Cum Lithium-ion Battery Plug & Play Solution’ on Amazon`,`Eastman Launches Next-Gen LithTec Combo on Amazon for Smarter Power Backup`,`Eastman Partners with Industrybuying for Wider Access to Clean Energy Products`,`Eastman Auto & Power showcases "Made in India" and “End to End Solar Energy Products” at  Middle East Energy 2025`,`Eastman powers up India with launch of largest inverter battery range`],z=e=>e.replace(/\s+/g,` `).trim(),B=e=>R.some(t=>z(t)===z(e)),V=()=>{document.querySelectorAll(`[data-media-card], .media-highlight, .resources-news-card`).forEach(e=>{let t=e.querySelector(`h3, .press-title-link`)?.textContent;t&&B(t)&&e.remove()})},V(),new MutationObserver(()=>{V()}).observe(document.body,{childList:!0,subtree:!0}),H=({title:e,href:t,image:n,meta:r,publisher:i})=>{let a=document.createElement(`a`);return a.className=`resources-news-card`,a.dataset.resourceFallback=`true`,a.href=t,a.target=`_blank`,a.rel=`noopener noreferrer`,a.innerHTML=`<img src="${n}" alt="${e}" loading="lazy" /><div><p class="resources-meta">${i?`<b>${i}</b><i></i>`:``}<span>${r}</span></p><h3>${e}</h3><span class="resources-card-arrow">↗</span></div>`,a},U=document.querySelectorAll(`.resources-news-grid`),U.length>=2&&(U.forEach(e=>{e.querySelectorAll(`[data-resource-fallback]`).forEach(e=>e.remove())}),U[0].append(H({title:`Eastman Auto and Power Limited Showcases Advanced Solar Innovations at RE-NXT 2025, Vijayawada`,href:`/eastman/documents/media/Eastman%20Auto%20and%20Power%20Ltd.%20Showcases%20Advanced%20Solar%20Innovations%20at%20RE-NXT%202025%2C%20Vijayawada.pdf`,image:`/eastman/images/media-news/live/20a44698518826.jpg`,meta:`27 Dec 2025`})),U[1].replaceChildren(H({title:`Eastman Auto & Power Wins Best Inverter Brand Award at MAHA Expo 2026`,href:`https://www.energetica-india.net/news/eastman-auto--power-wins-best-inverter-brand-award-at-maha-expo-2026`,image:`/eastman/images/media-news/live/maha-expo-2026.jpg`,publisher:`Energetica India`,meta:`08 Dec 2026`}),H({title:`Eastman Wins Best Inverter Brand Award, Putting Its Solar Inverter Range in the Spotlight`,href:`https://solarquarter.com/2026/12/10/eastman-wins-best-inverter-brand-award-putting-its-solar-inverter-range-in-the-spotlight/`,image:`/eastman/images/media-news/live/maha-expo-2026.jpg`,publisher:`SolarQuarter`,meta:`10 Dec 2026`}),H({title:`Eastman Auto & Power Wins Best Inverter Brand Award`,href:`https://www.manufacturingtodayindia.com/eastman-auto-power-wins`,image:`/eastman/images/media-news/live/maha-expo-2026.jpg`,publisher:`Manufacturing Today India`,meta:`10 Dec 2026`})))}));function G(e){let t=e.querySelector(`.media-latest-grid`);if(!t)return;let n=[...t.children];if(n.length<2)return;t.id=`latest-news-slider`,t.tabIndex=0,t.setAttribute(`aria-label`,`Latest News slides`),t.closest(`.media-latest`).setAttribute(`aria-roledescription`,`carousel`),n.forEach((e,t)=>{e.setAttribute(`role`,`group`),e.setAttribute(`aria-roledescription`,`slide`),e.setAttribute(`aria-label`,`${t+1} of ${n.length}`)});let r=document.createElement(`div`);r.className=`media-slider-controls`;let i=document.createElement(`button`),a=document.createElement(`button`),o=document.createElement(`div`);i.type=a.type=`button`,i.className=a.className=`media-slider-arrow`;let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14M12 5l7 7-7 7" /></svg>`;i.innerHTML=s,a.innerHTML=s,i.classList.add(`media-slider-arrow--previous`),i.setAttribute(`aria-label`,`Previous news slide`),a.setAttribute(`aria-label`,`Next news slide`),i.setAttribute(`aria-controls`,t.id),a.setAttribute(`aria-controls`,t.id),o.className=`media-slider-dots`,o.setAttribute(`role`,`group`),o.setAttribute(`aria-label`,`Choose news slide`),r.append(i,o,a),t.after(r);let c=[],l=0,u=window.matchMedia(`(prefers-reduced-motion: reduce)`);function d(e){t.scrollTo({left:c[Math.max(0,Math.min(e,c.length-1))],behavior:u.matches?`instant`:`smooth`})}function f(){l=c.reduce((e,n,r)=>Math.abs(n-t.scrollLeft)<Math.abs(c[e]-t.scrollLeft)?r:e,0),i.disabled=t.scrollLeft<=2,a.disabled=t.scrollLeft>=t.scrollWidth-t.clientWidth-2,[...o.children].forEach((e,t)=>{t===l?e.setAttribute(`aria-current`,`true`):e.removeAttribute(`aria-current`)})}function p(){let e=Math.max(0,t.scrollWidth-t.clientWidth);c=[...new Set([0,...n.map(t=>Math.min(e,t.offsetLeft-n[0].offsetLeft))].map(e=>Math.round(e)))],o.replaceChildren(),c.forEach((e,n)=>{let r=document.createElement(`button`);r.type=`button`,r.setAttribute(`aria-label`,`News position ${n+1}`),r.setAttribute(`aria-controls`,t.id),r.addEventListener(`click`,()=>d(n)),o.append(r)}),r.hidden=e<=2,f()}i.addEventListener(`click`,()=>d(l-1)),a.addEventListener(`click`,()=>d(l+1)),t.addEventListener(`scroll`,f,{passive:!0}),t.addEventListener(`keydown`,e=>{e.target===t&&[`ArrowLeft`,`ArrowRight`,`Home`,`End`].includes(e.key)&&(e.preventDefault(),d(e.key===`Home`?0:e.key===`End`?c.length-1:l+(e.key===`ArrowRight`?1:-1)))});let m=new ResizeObserver(()=>{t.isConnected?p():m.disconnect()});m.observe(t),p()}function K(){let e=document.querySelector(`[data-media-centre]`);if(!e||e.dataset.ready)return;e.dataset.ready=`true`,G(e);let t=[...e.querySelectorAll(`[data-media-tab]`)],n=[...e.querySelectorAll(`[data-media-panel]`)],r=new Set([`11 Mar 2026`,`08 Dec 2025`,`08 Oct 2025`,`18 Sep 2025`,`03 Sep 2025`,`25 Jul 2025`,`14 Jul 2025`,`10 May 2025`,`10 Apr 2025`,`05 Dec 2024`]),i=new Set([`Saur Energy|July 28, 2025`,`Energy Economic Times|April 15, 2025`,`Linkedin Post|April 15, 2025`,`Dubai Newsweek|April 13, 2025`,`Energy Economic Times|April 11, 2025`,`Khaleej Times|April 11, 2025`,`Energetica India|December 31, 2024`,`Dainik Jagran|December 28, 2024`,`Ev Mechanica|December 06, 2024`]);e.querySelector(`[role="tablist"]`).hidden=!1,e.querySelector(`.media-library`)?.classList.add(`media-library--compact`),n.forEach(e=>{e.setAttribute(`role`,`tabpanel`),e.setAttribute(`aria-labelledby`,`${e.id}-tab`);let t=[...e.querySelectorAll(`[data-media-card]`)],n=t.filter(e=>!R.some(t=>q(t)===q(e.querySelector(`h3, .press-title-link`)?.textContent))).filter(t=>e.dataset.mediaPanel!==`press-releases`||!r.has(t.dataset.date)).filter(t=>e.dataset.mediaPanel!==`news`||!i.has(`${t.dataset.publisher}|${t.dataset.date}`)),a=e.querySelector(`[data-media-publisher]`),o=e.querySelector(`[data-media-period]`),s=e.querySelector(`[data-media-more]`),c=e.querySelector(`[data-media-results]`);a&&(a.options[0].textContent=`Media House`),o.options[0].textContent=`All Dates`;let l=12;function u(){let r=Number(o.value),i=new Date;i.setHours(0,0,0,0),i.setDate(i.getDate()-r);let u=n.filter(e=>{let t=!a?.value||a.value===e.dataset.publisher,n=new Date(e.dataset.date);return t&&(!r||!Number.isNaN(n.getTime())&&n>=i)}),d=new Set(u.slice(0,l));t.forEach(e=>{e.hidden=!d.has(e)}),s.hidden=l>=u.length,c.hidden=!1;let f=e.querySelectorAll(`[data-media-card]:not([hidden])`).length;c.textContent=u.length?`Showing ${f} of ${u.length}`:`No items match the selected filters.`}[a,o].filter(Boolean).forEach(e=>{e.addEventListener(`change`,()=>{l=12,u()})}),s.addEventListener(`click`,()=>{l+=12,u()}),u()});function a(e){let r=t.find(t=>t.dataset.mediaTab===e)||t[0];t.forEach(e=>{let t=e===r;e.setAttribute(`aria-selected`,String(t)),e.tabIndex=t?0:-1}),n.forEach(e=>{e.hidden=e.dataset.mediaPanel!==r.dataset.mediaTab})}t.forEach((e,n)=>{e.addEventListener(`click`,()=>{a(e.dataset.mediaTab)}),e.addEventListener(`keydown`,e=>{let r;if(e.key===`ArrowRight`)r=(n+1)%t.length;else if(e.key===`ArrowLeft`)r=(n+t.length-1)%t.length;else if(e.key===`Home`)r=0;else if(e.key===`End`)r=t.length-1;else return;e.preventDefault(),a(t[r].dataset.mediaTab),t[r].focus()})}),a(window.location.hash.replace(/^#(?:media-)?/,``))}var q,J=e((()=>{W(),q=(e=``)=>e.replace(/\s+/g,` `).trim()}));function Y(){let e=document.querySelector(`[data-video-library]`);if(!e||e.dataset.ready)return;e.dataset.ready=`true`;let t=[...e.querySelectorAll(`[data-video-tab]`)],n=[...e.querySelectorAll(`[data-video-panel]`)],r=e.querySelector(`[role="tablist"]`);r&&(r.hidden=!1);function i(e){let r=t.find(t=>t.dataset.videoTab===e)||t[0];t.forEach(e=>{let t=e===r;e.setAttribute(`aria-selected`,String(t)),e.tabIndex=t?0:-1}),n.forEach(e=>{e.hidden=e.dataset.videoPanel!==r.dataset.videoTab,e.setAttribute(`role`,`tabpanel`),e.setAttribute(`aria-labelledby`,`${e.id}-tab`)})}t.forEach((e,n)=>{e.addEventListener(`click`,()=>i(e.dataset.videoTab)),e.addEventListener(`keydown`,e=>{let r;if(e.key===`ArrowRight`)r=(n+1)%t.length;else if(e.key===`ArrowLeft`)r=(n+t.length-1)%t.length;else if(e.key===`Home`)r=0;else if(e.key===`End`)r=t.length-1;else return;e.preventDefault(),i(t[r].dataset.videoTab),t[r].focus()})}),t.length&&i(window.location.hash.replace(/^#(?:video-)?/,``));let a=e.querySelector(`[data-video-dialog]`),o=e.querySelector(`[data-video-frame]`),s=e.querySelector(`#video-player-title`),c=e.querySelector(`[data-video-watch]`),l;e.addEventListener(`click`,e=>{let t=e.target.closest(`[data-video-play]`);if(!t||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||typeof a.showModal!=`function`)return;e.preventDefault();let n=new URL(t.dataset.videoEmbed);if(n.hostname!==`www.youtube.com`||!/^\/embed\/[\w-]{11}$/.test(n.pathname))return;n.searchParams.set(`autoplay`,`1`);let r=document.createElement(`iframe`);r.src=n.href,r.title=t.dataset.videoTitle,r.allow=`autoplay; encrypted-media; picture-in-picture; fullscreen`,r.allowFullscreen=!0,r.referrerPolicy=`strict-origin-when-cross-origin`,o.replaceChildren(r),s.textContent=t.dataset.videoTitle,c.href=t.href,l=t,a.showModal(),document.body.classList.add(`video-player-open`)}),e.querySelector(`[data-video-close]`).addEventListener(`click`,()=>a.close()),a.addEventListener(`click`,e=>{if(e.target!==a)return;let t=a.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&a.close()}),a.addEventListener(`close`,()=>{o.replaceChildren(),document.body.classList.remove(`video-player-open`),l?.focus({preventScroll:!0})})}var X=e((()=>{}));export{W as a,F as c,C as d,w as f,t as g,s as h,K as i,E as l,a as m,Y as n,L as o,c as p,J as r,I as s,X as t,T as u};