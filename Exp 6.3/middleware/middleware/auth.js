module.exports = (req, res, next) => {
  const token = req.headers.authorization
  if (!token || !token.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Unauthorized" })
  }
  const extractedToken = token.split(" ")[1]
  if (extractedToken !== "12345") {
    return res.status(403).json({ error: "Forbidden" })
  }
  next()
}
