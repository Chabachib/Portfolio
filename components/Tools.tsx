import { toolGroups } from '@/lib/portfolio'
import Icon from './Icon'

export default function Tools() {
  return (
    <section className="section tools" id="tools" aria-labelledby="tools-title">
      <div className="container split">
        <h2 id="tools-title">Tools and technologies</h2>
        <div className="tool-groups">
          {toolGroups.map((group) => (
            <div className="tool-group" key={group.label}>
              <h3>{group.label}</h3>
              <ul>
                {group.items.map((tool) => (
                  <li key={tool.name}>
                    <Icon src={tool.icon ? `/icons/tools/${tool.icon}.svg` : undefined} />
                    {tool.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
