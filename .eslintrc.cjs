module.exports = {
  env: {
    browser: true,
    es2022: true,
  },
  extends: [
    "eslint:recommended",
    "standard" 
  ],
  parserOptions: {
    ecmaVersion: "latest",
    sourceType: "module", 
  },
  plugins: [], 
  rules: {
    "no-unused-vars": ["warn"],
    semi: ["error", "always"],
    quotes: "off",
    "comma-dangle": "off",
    "space-before-function-paren": ["error", "never"],
    "spaced-comment": "off"
  }
};
