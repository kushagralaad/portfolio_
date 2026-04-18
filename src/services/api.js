import axios from "axios"

export const getRepos = () =>
  axios.get("https://api.github.com/users/Sanviklaad/repos")

export const getCrypto = () =>
  axios.get("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd")