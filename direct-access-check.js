// ============================================================
// 公共防直达检测脚本（最终修复版）
// 使用方式：在页面中引入 <script src="direct-access-check.js"></script>
// ============================================================

(function(){
  try{
    // 登录页统一绝对地址（跨仓库复制到别的域名时，相对 login.html 会 404）
    var LOGIN_PAGE = (typeof XAUTH !== 'undefined' && XAUTH.LOGIN_PAGE)
      ? XAUTH.LOGIN_PAGE
      : 'https://cqxjw-class7-2020.pages.dev/login.html';

    // 检查是否已登录（优先用 xauth.js 校验过有效期的会话，过期残留会被其自动清除）
    var xuser = (typeof XAUTH !== 'undefined' && typeof XAUTH.getUser === 'function') ? XAUTH.getUser() : null;
    var hasSession = xuser || localStorage.getItem('sb_session') || localStorage.getItem('sb_admin') ||
                      sessionStorage.getItem('sb_session') || sessionStorage.getItem('sb_admin');
    var loggedIn = xuser || sessionStorage.getItem('logged_in') || localStorage.getItem('logged_in');

    // URL 仍带跨域身份参数：刚从登录页/其它站跳进来，本地存储落盘可能尚未完成，先视为已登录
    if(typeof XAUTH !== 'undefined' && XAUTH.hasAuthParam && XAUTH.hasAuthParam()){
      loggedIn = true;
      hasSession = true;
    }
    
    // 检查是否是访客
    var isVisitor = sessionStorage.getItem('visitor_verified') || 
                    sessionStorage.getItem('mode') === 'visitor' ||
                    localStorage.getItem('mode') === 'visitor';
    
    // 检查是否是管理员页面（需要管理员权限）
    var isAdminPage = window.location.pathname.indexOf('admin-') >= 0;
    
    // 如果未登录且不是访客，跳转到登录页（延迟并二次确认，排除受限 WebView 下会话尚未落盘的误踢）
    if(!loggedIn || !hasSession){
      if(!isVisitor){
        setTimeout(function(){
          var stillOut = !(typeof XAUTH !== 'undefined' && XAUTH.isLoggedIn && XAUTH.isLoggedIn()) &&
            !localStorage.getItem('sb_session') && !localStorage.getItem('sb_admin') &&
            !sessionStorage.getItem('sb_session') && !sessionStorage.getItem('sb_admin');
          if(stillOut) window.location.href = LOGIN_PAGE;
        }, 600);
        return;
      }
    }
    
    // 如果是管理员页面，检查是否是管理员
    if(isAdminPage && loggedIn && hasSession){
      try{
        var adm = xuser;
        if(!adm){
          adm = JSON.parse(localStorage.getItem('sb_admin') || sessionStorage.getItem('sb_admin') || 'null')
             || JSON.parse(localStorage.getItem('sb_session') || sessionStorage.getItem('sb_session') || 'null');
        }
        var okAdmin = false;
        if(typeof XAUTH !== 'undefined' && typeof XAUTH.isManager === 'function'){
          okAdmin = XAUTH.isManager(adm);
        }else{
          var SUPER = ["919f3af0-801d-4d7b-87b4-03bedc9d2896", "6522e17f-14ea-4f1f-b20d-10457d598fef", "f915625c-7fb5-48b8-809e-7c12ab2b7c49"];
          var LIMITED = ["5964bb63-a902-4215-b9d6-05f0555b1c1c", "5c2a58fa-f594-4a9c-a2d7-e2dcc3d04fec"];
          var rid = String(adm && adm.uid || '').toLowerCase();
          var r = String(adm && adm.role || '').toLowerCase();
          okAdmin = ['admin','super_admin'].indexOf(r) >= 0 ||
            SUPER.concat(LIMITED).map(function(x){return x.toLowerCase();}).indexOf(rid) >= 0;
        }
        if(!okAdmin){
          setTimeout(function(){
            window.location.href = LOGIN_PAGE;
          }, 100);
          return;
        }
      }catch(e){
        setTimeout(function(){
          window.location.href = LOGIN_PAGE;
        }, 100);
        return;
      }
    }
  }catch(e){
    // 如果有错误，不阻止页面加载，只在控制台输出错误
    console.error('防直达检测错误:', e);
  }
})();
