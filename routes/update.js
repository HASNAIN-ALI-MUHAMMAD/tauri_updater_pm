// import { SemVer } from "semver";
import update from "../update.json" with { type: "json" };
import express from "express";
import semver from "semver";

const router = express.Router();


/* GET home page. */
router.get('/:target/:current_version', function(req, res, next) {
  const { target, current_version } = req.params;
  const { version, notes, pub_date, signature, url, platform } = update;
  console.log(target, current_version, version, platform);
  if (target !== platform) {
    return res.status(204).send();
  }
  let semver_current_version = semver.coerce(current_version);
  if (!semver_current_version) { 
    return res.status(400).send();
  }
  if (semver.gte(semver_current_version, version)) {
    return res.status(204).send();
  }
  else {
    res.send({ version, notes, pub_date, signature, url }) 
  }
});

export default router;
