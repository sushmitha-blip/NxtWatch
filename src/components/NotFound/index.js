import {ThemeContext} from '../../context/ThemeProvider'
import styledComponent from './styledComponent'

const {NotFoundCon} = styledComponent

const NotFound = () => (
  <ThemeContext.Consumer>
    {({isDarkMode}) => (
      <NotFoundCon isDark={isDarkMode}>
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-light-theme-img.png"
          alt="not found"
        />
        <h1>Page Not Found</h1>
        <p>We are sorry, the page you requested could not be found.</p>
      </NotFoundCon>
    )}
  </ThemeContext.Consumer>
)

export default NotFound
