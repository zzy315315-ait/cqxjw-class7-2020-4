// ============================================================
// 配置文件 - 所有页面共享
// 修改密钥、管理员UID只需要改这一个文件
// ============================================================
var CONFIG = {
  // Supabase配置
  SUPABASE_URL: "https://ekfntkpjqzmkibdimtru.supabase.co",
  ANON_KEY: "sb_publishable_Z3wpxD9ZRbXm9-gPPQOGZg_KKhr_yIs",

  // 同级超管：可删改任何留言、处理/回复/删除全部反馈与对话
  SUPER_ADMIN_UIDS: [
    "919f3af0-801d-4d7b-87b4-03bedc9d2896",  // 超级管理员
    "6522e17f-14ea-4f1f-b20d-10457d598fef",  // admin
    "f915625c-7fb5-48b8-809e-7c12ab2b7c49"   // 12号 周子义（与超管同级）
  ],

  // 受限管理：可查看/回复反馈与对话，不能删改他人内容
  LIMITED_ADMIN_UIDS: [
    "5964bb63-a902-4215-b9d6-05f0555b1c1c",  // 管理员验证账户
    "5c2a58fa-f594-4a9c-a2d7-e2dcc3d04fec"   // 7号 唐颢原（受限）
  ],

  // 兼容旧页面引用：ADMIN_UIDS 指向同级超管，ADMIN_EXTRA_UIDS 指向受限管理
  ADMIN_UIDS: ["919f3af0-801d-4d7b-87b4-03bedc9d2896", "6522e17f-14ea-4f1f-b20d-10457d598fef"],
  ADMIN_EXTRA_UIDS: ["5964bb63-a902-4215-b9d6-05f0555b1c1c", "5c2a58fa-f594-4a9c-a2d7-e2dcc3d04fec"],

  // 开发者学号（仅作展示兜底，不再作为权限判定依据）
  DEV_SIDS: ["12"],

  // 老师邮箱
  TEACHER_EMAIL: "denglaoshi@class20207.com",

  // 四个仓库的域名
  DOMAINS: {
    login: "https://cqxjw-class7-2020.pages.dev",
    home: "https://cqxjw-class7-2020-2.pages.dev",
    others: "https://cqxjw-class7-2020-3.pages.dev",
    admin: "https://cqxjw-class7-2020-4.pages.dev"
  },

  // 页面跳转地址（跨仓库使用完整URL）
  PAGES: {
    // 登录页仓库
    login: "https://cqxjw-class7-2020.pages.dev/index.html",
    internalLogin: "https://cqxjw-class7-2020.pages.dev/internal-login.html",
    adminLogin: "https://cqxjw-class7-2020.pages.dev/admin-login.html",
    register: "https://cqxjw-class7-2020.pages.dev/register.html",
    // 主页仓库
    visitor: "https://cqxjw-class7-2020-2.pages.dev/visitor.html",
    userHome: "https://cqxjw-class7-2020-2.pages.dev/a3x7k2m9p4q8r3t6w1y5u0i2o4.html",
    adminHome: "https://cqxjw-class7-2020-2.pages.dev/admin-main.html",
    // 管理设置仓库（当前仓库4）
    adminSettings: "admin-settings.html",
    settings: "settings.html",
    changePassword: "change-password.html",
    adminFeedback: "admin-feedback.html",
    adminLeaderboard: "admin-leaderboard.html",
    pptViewer: "ppt-viewer.html",
    pptShow: "ppt-show.html",
    // 其他功能仓库（仓库3）
    message: "https://cqxjw-class7-2020-3.pages.dev/message.html",
    contactAdmin: "https://cqxjw-class7-2020-3.pages.dev/contact-admin.html",
    conversation: "https://cqxjw-class7-2020-3.pages.dev/conversation.html",
    about: "https://cqxjw-class7-2020-3.pages.dev/about.html",
    gallery: "https://cqxjw-class7-2020-3.pages.dev/gallery.html",
    classwall: "https://cqxjw-class7-2020-3.pages.dev/classwall.html",
    developers: "https://cqxjw-class7-2020-3.pages.dev/developers.html",
    classmates: "https://cqxjw-class7-2020-3.pages.dev/classmates.html"
  },

  // 登录保持天数
  LOGIN_KEEP_DAYS: 30
};

/* ---- 统一角色判断（各页面复用，避免各处白名单口径不一致） ---- */
(function (C) {
  function lowerArr(arr) { return arr.map(function (x) { return String(x).toLowerCase(); }); }
  C._uidL = function (u) { return String(u && u.uid || '').toLowerCase(); };
  C._roleL = function (u) { return String(u && u.role || '').toLowerCase(); };
  C.isSuperAdmin = function (u) {
    if (!u || !u.uid) return false;
    if (lowerArr(C.SUPER_ADMIN_UIDS).indexOf(C._uidL(u)) >= 0) return true;
    return ['super_admin', 'admin'].indexOf(C._roleL(u)) >= 0;
  };
  C.isLimitedAdmin = function (u) {
    if (!u || !u.uid) return false;
    return lowerArr(C.LIMITED_ADMIN_UIDS).indexOf(C._uidL(u)) >= 0;
  };
  C.isManager = function (u) { return C.isSuperAdmin(u) || C.isLimitedAdmin(u); };
  C.canModerateContent = function (u) { return C.isSuperAdmin(u); };
})(CONFIG);
