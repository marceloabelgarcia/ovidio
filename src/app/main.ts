import './style.css'
import { Widget } from 'core/widget'
import { AppContainer } from 'catalog/html/core/primitives/app'
import { Examples } from 'catalog/example'

new Widget(new AppContainer(), [
  { child: Examples },
])
