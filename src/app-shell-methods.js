  clearHeldInput(){
    this.keys.clear();this.mouse.down=false;this.joy.id=-1;this.aimTouchId=-1;
    this.gardenTouch?.clear();if(this.garden){this.garden.vx=0;this.garden.jumpHeld=false;}
  }
  wireAppShell(){
    this.appSuspended=false;
    this.onAppVisibility=()=>{if(document.hidden)this.suspendApp();};
    this.onAppBlur=()=>this.clearHeldInput();
    document.addEventListener('visibilitychange',this.onAppVisibility);
    window.addEventListener('blur',this.onAppBlur);
    this.resumeButton=document.getElementById('resume-session');
    this.onResumeSession=()=>this.resumeApp();
    this.resumeButton?.addEventListener('click',this.onResumeSession);
  }
  suspendApp(){
    this.clearHeldInput();
    if(this.saveEditorOpen||!['garden','fight','intro','dance','wheel','prologue','storycard','archLoad'].includes(this.state))return;
    if(this.garden)this.saveJourney();else this.persist();
    if(this.archTest)this.pauseArchTest('App in background · Resume when ready.');
    this.appSuspended=true;
    const overlay=document.getElementById('session-pause');if(overlay)overlay.hidden=false;
  }
  resumeApp(){
    this.clearHeldInput();this.appSuspended=false;this.lastTime=0;
    const overlay=document.getElementById('session-pause');if(overlay)overlay.hidden=true;
    // Arch's audio remains explicitly paused. Its normal P/Resume control owns
    // the transport, so returning from another app cannot start it silently.
    try{window.focus();}catch{}
  }
