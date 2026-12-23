
<template>
  <section class="not-found">

    <div class="not-found-content">
      <span>🍲</span>

      <h1>404</h1>

      <h2>يبدو أنك ضللت طريق المطبخ!</h2>

      <p>
        الصفحة التي تبحث عنها غير موجودة.
      </p>

      <RouterLink to="/" class="home-button">
        العودة إلى الصفحة الرئيسية
      </RouterLink>
    </div>

  </section>
</template>

<style scoped>
.not-found {
  min-height: 550px;
  display: grid;
  place-items: center;
  padding: 30px;
  text-align: center;
}

.not-found-content > span {
  font-size: 65px;
}

.not-found h1 {
  font-size: 85px;
  color: var(--color-primary);
  margin: 5px 0;
}

.not-found h2 {
  font-size: 23px;
}

.not-found p {
  color: var(--color-muted);
}

.home-button {
  display: inline-block;
  background: var(--color-primary);
  color: white;
  padding: 13px 22px;
  border-radius: var(--radius-full);
  margin-top: 15px;
}
</style>
