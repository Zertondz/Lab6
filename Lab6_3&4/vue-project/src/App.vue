<template>
  <div>
    <nav>
      <RouterLink to="/">Home</RouterLink>
      |
      <RouterLink to="/add">Add</RouterLink>
      |
      <RouterLink to="/about">About</RouterLink>
    </nav>
    <RouterView />
  </div>
</template>
<style scoped>
nav {
  margin-bottom: 20px;
}
a {
  margin-right: 10px;
}
</style>