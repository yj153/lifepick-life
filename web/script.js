(function(){
  'use strict';
  const form=document.getElementById('inquiryForm');
  const button=document.getElementById('submitButton');
  const status=document.getElementById('formStatus');
  if(!form||!button||!status)return;
  const kind=document.getElementById('kind');
  const marketingFields=document.getElementById('marketingFields');
  const productionBudgetField=document.getElementById('productionBudgetField');
  const productionBudget=document.getElementById('budget');
  const platforms=document.getElementById('platforms');
  const adBudget=document.getElementById('adBudget');
  function updateKind(){
    const hasMarketing=kind.value==='marketing'||kind.value==='combined';
    const onlyMarketing=kind.value==='marketing';
    marketingFields.hidden=!hasMarketing;
    productionBudgetField.hidden=onlyMarketing;
    productionBudget.required=!onlyMarketing;
    productionBudget.disabled=onlyMarketing;
    platforms.disabled=!hasMarketing;
    adBudget.disabled=!hasMarketing;
  }
  kind.addEventListener('change',updateKind);
  updateKind();
  const show=(message,type)=>{status.textContent=message;status.className='form-status '+type;};
  form.addEventListener('submit',async function(event){
    event.preventDefault();
    status.className='form-status';status.textContent='';
    if(!form.checkValidity()){form.reportValidity();return;}
    if(!document.getElementById('consent').checked){show('개인정보 수집·이용에 동의해 주세요.','error');return;}
    button.disabled=true;button.textContent='접수 중입니다…';
    try{
      const response=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{'Accept':'application/json'}});
      if(response.ok){show('문의가 정상 접수되었습니다. 내용을 확인한 뒤 연락드리겠습니다.','success');form.reset();updateKind();}
      else{let detail='';try{const json=await response.json();if(Array.isArray(json.errors))detail=json.errors.map(e=>e.message).join(' ');}catch(_e){}show('문의 접수에 실패했습니다. '+(detail||'입력 내용을 확인하고 다시 시도하거나 이메일로 문의해 주세요.'),'error');}
    }catch(_error){show('네트워크 문제로 접수되지 않았습니다. 다시 시도하거나 이메일로 문의해 주세요.','error');}
    finally{button.disabled=false;button.textContent='무료 견적 문의하기 →';}
  });
})();
