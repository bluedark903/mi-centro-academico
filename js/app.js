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
    const componentName=code=>plan.components.find(c=>c.code===code)?.name||code;
    const render=()=>{
      const period=plan.periods[active];
      title.textContent="Periodo "+period.number;
      credits.textContent=period.referenceCredits+" créditos de referencia · "+period.courses.length+" asignaturas obligatorias";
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
        const meta=document.createElement("small");meta.textContent="Código: "+course.code+" · "+course.credits+" créditos · "+componentName(course.component);info.appendChild(meta);
        const tag=document.createElement("span");tag.className="course-tag";tag.textContent="Obligatoria";
        item.append(info,tag);list.appendChild(item);
      });
      period.electiveSlots.forEach(slot=>{
        const item=document.createElement("div");item.className="course-item elective-slot";
        const info=document.createElement("div");
        const name=document.createElement("strong");name.textContent=componentName(slot.component);info.appendChild(name);
        const meta=document.createElement("small");meta.textContent="Cupo electivo · "+slot.credits+" créditos · puedes elegir una asignatura válida de este componente";info.appendChild(meta);
        const tag=document.createElement("span");tag.className="course-tag";tag.textContent="Electiva";
        item.append(info,tag);list.appendChild(item);
      });
    };
    render();
  }
});