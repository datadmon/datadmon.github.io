/* Build one bounded search. The city and neighbourhood never leave this page. */
(() => {
  'use strict';
  function build({city,uf,area,kind,portal,type,limit}) {
    const place = value=>value.trim().replace(/ +/g,' ');
    const simple = /^(?=.*\p{L})[\p{L}\p{M}0-9 .'\u2019()/-]{1,100}$/u;
    city=place(city);area=place(area);
    if (!simple.test(city) || !'AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO'.split(' ').includes(uf)) {
      throw Error('Digite a cidade sem a UF e selecione o estado ao lado.');
    }
    if (area&&!simple.test(area)) throw Error('Digite apenas um bairro ou deixe o campo vazio.');
    if (!['sale','rent'].includes(kind)||!['zap','vivareal','both'].includes(portal) ||
        !['','house','apartment'].includes(type)||![50,250,1000,4000,10000,50000].includes(limit)) {
      throw Error('Confira os filtros da busca.');
    }
    const job={locations:[city+', '+uf],business:kind,portals:portal==='both'?['zap','vivareal']:[portal],maxResults:limit};
    if (area)job.neighborhoods=[area];
    if (type)job.propertyTypes=[type];
    return job;
  }
  function fee(job,unit,start) {
    const total=job.maxResults*unit+start;
    const usd=n=>'US$ '+(n/1000000).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:6});
    return 'Para '+job.maxResults.toLocaleString('pt-BR')+' anúncios, a tarifa de tabela com uma unidade de início é de '+
      usd(total)+'. Reserve '+usd(Math.ceil(total/10000)*10000)+'.';
  }
  if(typeof document==='undefined'){
    if(typeof module!=='undefined')module.exports={build,fee};
    return;
  }
  const $=id=>document.getElementById('br-'+id);
  const rates=document.getElementById('imoveis').dataset;
  const update=()=>{
    const btn=$('order').querySelector('.copy');
    if(btn)btn.textContent='Copiar';
    $('order').hidden=true;
    $('input').textContent='';
    try {
      const job=build({city:$('city').value,uf:$('uf').value,area:$('area').value,kind:$('kind').value,
        portal:$('site').value,type:$('type').value,limit:Number($('limit').value)});
      $('est').textContent=fee(job,Number(rates.unit),Number(rates.start));
      $('input').textContent=JSON.stringify(job,null,2);
      $('order').hidden=false;
    }catch(e){$('est').textContent=e.message;}
  };
  $('form').hidden=false;
  $('form').addEventListener('input',update);
  $('form').addEventListener('change',update);
  update();
})();
