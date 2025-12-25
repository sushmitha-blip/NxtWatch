import React, {Component} from 'react'

const ThemeContext = React.createContext({
  isDarkMode: false,
  onToggleTheme: () => {},
})

class ThemeProvider extends Component {
  state = {
    isDarkMode: false,
  }

  onToggleTheme = () => {
    this.setState(prev => ({
      isDarkMode: !prev.isDarkMode,
    }))
  }

  render() {
    const {children} = this.props
    const {isDarkMode} = this.state

    return (
      <ThemeContext.Provider
        value={{isDarkMode, toggleTheme: this.onToggleTheme}}
      >
        {children}
      </ThemeContext.Provider>
    )
  }
}

export {ThemeProvider, ThemeContext}
