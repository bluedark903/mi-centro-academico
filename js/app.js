document.addEventListener("DOMContentLoaded",()=>{
  const date=document.getElementById("today");
  if(date) date.textContent=new Intl.DateTimeFormat("es-CO",{weekday:"long",day:"numeric",month:"long",year:"numeric"}).format(new Date());
  const plan=window.ACADEMIC_DATA?.unad;
  const tabs=document.getElementById("period-tabs");
  const list=document.getElementById("course-list");
  const title=document.getElementById("period-title");
  const credits=document.getElementById("period-credits");
  if(plan&&tabs&&list){
    let active=0;
    const render=()=>{
      const period=plan.periods[active];
      const periodCredits=period.courses.reduce((sum,c)=>sum+c.credits,0);
      title.textContent="Periodo "+period.number;
      credits.textContent=periodCredits+" créditos obligatorios · "+period.courses.length+" asignaturas";
      tabs.innerHTML="";
      plan.periods.forEach((p,i)=>{
        const b=document.createElement("button");
        b.className="period-tab"+(i===active?" active":"");
        b.type="button";b.textContent=p.number;b.setAttribute("aria-pressed",String(i===active));
        b.addEventListener("click",()=>{active=i;render();});
        tabs.appendChild(b);
      });
      list.innerHTML="";
      period.courses.forEach(course=>{
        const item=document.createElement("div");item.className="course-item";
        const info=document.createElement("div");
        const name=document.createElement("strong");name.textContent=course.name;info.appendChild(name);
        const meta=document.createElement("small");
        meta.textContent="Código: "+course.code+" · "+course.component+(course.prerequisites?.length?" · Prerrequisitos: "+course.prerequisites.join(", "):"");
        info.appendChild(meta);
        const tag=document.createElement("span");tag.className="course-tag";tag.textContent=course.credits+" créditos";
        item.append(info,tag);list.appendChild(item);
      });
    };
    render();
    const req=plan.graduationRequirements||[];
    const target=document.getElementById("graduation-requirements");
    if(target){
      target.innerHTML="";
      req.forEach(course=>{
        const item=document.createElement("div");item.className="course-item";
        const info=document.createElement("div");
        const name=document.createElement("strong");name.textContent=course.name;info.appendChild(name);
        const meta=document.createElement("small");meta.textContent=(course.code?"Código: "+course.code+" · ":"")+course.component;info.appendChild(meta);
        const tag=document.createElement("span");tag.className="course-tag";tag.textContent=course.credits?course.credits+" créditos":"Por definir";
        item.append(info,tag);target.appendChild(item);
      });
    }
  }
});