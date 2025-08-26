import * as path from "path"
import * as moduleAlias from "module-alias"

const files = path.resolve(__dirname, "../..", "package.json")

moduleAlias.addAliases({
  "@src": path.join(files, "src"),
  "@test": path.join(files, "test"),
})
