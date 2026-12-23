
<template>
  <footer class="footer">
    <div class="footer-container">

      <div class="footer-brand">
        <h2>🍲 طبخة عَ القَدّ</h2>
        <p>
          المكونات الموجودة عندك قد تكون بداية
          لوجبة لذيذة!
        </p>
      </div>

      <div class="footer-links">
        <h3>روابط سريعة</h3>

        <RouterLink to="/">الرئيسية</RouterLink>
        <RouterLink to="/recipes">الوصفات</RouterLink>
        <RouterLink to="/suggest">اقترح وصفة</RouterLink>
      </div>

      <div class="footer-message">
        <h3>شاركنا إبداعك</h3>
        <p>
          لديك وصفة مميزة؟ ساهم في إثراء مجتمعنا
          بوصفة جديدة.
        </p>
        <RouterLink to="/suggest">
          أرسل وصفتك ←
        </RouterLink>
      </div>

    </div>

    <div class="footer-bottom">
      © {{ new Date().getFullYear() }} طبخة عَ القَدّ
      — جميع الحقوق محفوظة
    </div>
  </footer>
</template>

<style scoped>
.footer {
  margin-top: 60px;
  background: #3D352F;
  color: white;
}

.footer-container {
  max-width: var(--container-width);
  margin: auto;
  padding: 45px 24px;
  display: grid;
  grid-template-columns: 1.5fr 1fr 1.5fr;
  gap: 40px;
}

.footer h2 {
  color: #E5AD55;
  font-size: 22px;
}

.footer h3 {
  font-size: 16px;
  margin-bottom: 14px;
}

.footer p,
.footer a {
  color: #D8CFC5;
  font-size: 13px;
  line-height: 2;
}

.footer-links {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.footer a:hover {
  color: #E5AD55;
}

.footer-bottom {
  border-top: 1px solid #625950;
  text-align: center;
  padding: 18px;
  font-size: 12px;
  color: #D8CFC5;
}

@media (max-width: 650px) {
  .footer-container {
    grid-template-columns: 1fr;
    gap: 20px;
  }
}
</style>
