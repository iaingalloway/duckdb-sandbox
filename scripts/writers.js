import fs from "fs";
import path from "path";
import yaml from "js-yaml";

const YAML_OPTIONS = { lineWidth: 120, quotingType: '"' };

export function writeYaml(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, yaml.dump(data, YAML_OPTIONS));
}

export function writeMdFrontmatter(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const frontmatterYaml = yaml.dump(data, YAML_OPTIONS);
  fs.writeFileSync(filePath, `---\n${frontmatterYaml}---\n`);
}
