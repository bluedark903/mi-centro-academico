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
      title.textContent="Periodo "+period.number;
      credits.textContent=period.credits+" créditos";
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
        const meta=document.createElement("small");meta.textContent=course.code?"Código: "+course.code:"Curso sin código visible en la imagen";info.appendChild(meta);
        const tag=document.createElement("span");
        if(course.elective){tag.className="course-tag";tag.textContent="Electivo";}
        else if(Number.isFinite(course.grade)){tag.className="course-tag done";tag.textContent="Nota: "+course.grade.toFixed(1);}
        else {tag.className="course-tag";tag.textContent="Pendiente";}
        item.append(info,tag);list.appendChild(item);
      });
    };
    render();
  }
  document.querySelectorAll(".card-link").forEach(link=>link.addEventListener("click",()=>{
    const program=link.dataset.program;
    const section=document.querySelector("#seguimiento");
    if(section)section.dataset.selectedProgram=program;
  }));
});