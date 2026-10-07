module.exports = {
  presets: [
    ["@babel/preset-env", {
      targets: {
        browsers: ["last 2 versions", "ie >= 11"]
      },
      useBuiltIns: "entry",
      corejs: 3,
      modules: false
    }],
    "@babel/preset-react"
  ],
  plugins: [
    "@babel/plugin-proposal-nullish-coalescing-operator",
    "@babel/plugin-proposal-optional-chaining"
  ]
};
