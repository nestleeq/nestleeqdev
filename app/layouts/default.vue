<template>
  <div class="relative min-h-screen overflow-x-clip">
    <div aria-hidden="true" class="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div class="absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-mint-400/10 blur-[140px]" />
      <div class="absolute -right-40 top-1/3 h-[420px] w-[420px] rounded-full bg-sky-400/10 blur-[120px]" />
      <div class="absolute -left-32 bottom-0 h-[380px] w-[380px] rounded-full bg-violet-400/10 blur-[120px]" />
    </div>

    <SiteHeader />
    <main>
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>
