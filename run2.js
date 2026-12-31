/* متجر المجد — تصحيحات صغيرة على المشغّل الداخلي */
(function(){
  try{
    /* APPS معرّف بـ let جوه السكربت الرئيسي، فبنعرّضه على window عشان المشغّل يقرأ أسماء الأيقونات صح */
    Object.defineProperty(window, 'APPS', { configurable:true, get:function(){ return APPS; } });
  }catch(e){}
  try{
    /* كارت المتجر نفسه يفتح صفحة التفاصيل بتاعته بدل ما يفتح نفسه جوه نفسه */
    if (typeof RUN_TOP !== 'undefined') RUN_TOP['mjd-store'] = 0;
    if (typeof RUN_NONE !== 'undefined') RUN_NONE['mjd-store'] = 1;
  }catch(e){}
})();
