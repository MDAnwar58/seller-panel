/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,js}"
  ],
  theme: {
    extend: {
      boxShadow: {
        "sider-item": "var(--admin-sider-item-shadow)",
      },
      backgroundImage: {
        "gradient-sider-item":
        "linear-gradient(var(--admin-sider-item-background-gradient))",
      },
    },
  },
  plugins: [],
}

