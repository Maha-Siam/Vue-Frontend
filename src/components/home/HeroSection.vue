
<template>
  <section class="hero-section">
    <div class="hero-container">

      <div class="hero-content">

        <span class="hero-label">
          🍃 مطبخك يبدأ من هنا
        </span>

        <h1>
          شو عندك بالمطبخ؟
          <span>خلينا نطبخ!</span>
        </h1>

        <p>
          لا تحتار شو تطبخ اليوم!
          أدخل المكونات الموجودة عندك،
          ودعنا نساعدك تكتشف وصفات لذيذة
          تناسب الموجود في مطبخك.
        </p>

        <a href="#ingredient-section" class="hero-button">
          اكتشف ماذا أطبخ اليوم
          <span>←</span>
        </a>

        <div class="hero-note">
          <span>✓</span>
          وصفات من مكوناتك المتوفرة
        </div>

      </div>

      <div class="hero-image">
        <img
          src="https://images.unsplash.com/photo-1547592180-85f173990554?w=800"
          alt="طبق طعام شهي"
        />

        <div class="image-badge">
          <span>🍽️</span>
          <div>
            <strong>أفكار جديدة</strong>
            <small>من مطبخك إلى مائدتك</small>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<style scoped>
.hero-section {
  background: var(--color-background);
  padding: 65px 24px;
}

.hero-container {
  max-width: var(--container-width);
  margin: auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 55px;
}

.hero-content {
  text-align: right;
}

.hero-label {
  display: inline-block;
  background: #E9DFC9;
  color: var(--color-secondary);
  padding: 8px 16px;
  border-radius: var(--radius-full);
  font-size: 13px;
  font-weight: 700;
}

.hero-content h1 {
  font-size: clamp(32px, 4vw, 52px);
  line-height: 1.5;
  font-weight: 800;
  margin: 22px 0 12px;
}

.hero-content h1 span {
  display: block;
  color: var(--color-primary);
}

.hero-content p {
  color: var(--color-muted);
  font-size: 16px;
  line-height: 2.1;
  max-width: 500px;
}

.hero-button {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  background: var(--color-primary);
  color: white;
  padding: 15px 25px;
  border-radius: var(--radius-full);
  font-weight: 700;
  margin-top: 20px;
  transition: 0.2s;
}

.hero-button:hover {
  background: var(--color-primary-hover);
  transform: translateY(-2px);
}

.hero-note {
  margin-top: 18px;
  font-size: 13px;
  color: var(--color-secondary);
}

.hero-note span {
  font-weight: 800;
  margin-left: 6px;
}

.hero-image {
  position: relative;
}

.hero-image img {
  width: 100%;
  height: 390px;
  object-fit: cover;
  border-radius: 35px;
  box-shadow: var(--shadow-card);
}

.image-badge {
  position: absolute;
  bottom: 20px;
  right: -15px;
  background: white;
  padding: 14px 20px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  gap: 12px;
  box-shadow: var(--shadow-card);
}

.image-badge > span {
  font-size: 28px;
}

.image-badge strong,
.image-badge small {
  display: block;
}

.image-badge strong {
  font-size: 14px;
}

.image-badge small {
  color: var(--color-muted);
  font-size: 11px;
}

@media (max-width: 768px) {
  .hero-container {
    grid-template-columns: 1fr;
    gap: 35px;
  }

  .hero-image img {
    height: 280px;
  }

  .hero-section {
    padding: 40px 20px;
  }
}
</style>
