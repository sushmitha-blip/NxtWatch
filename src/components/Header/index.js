import {Component} from 'react'
import {Link, withRouter} from 'react-router-dom'
import Popup from 'reactjs-popup'
import {FaLightbulb} from 'react-icons/fa'
import Cookies from 'js-cookie'

import {ThemeContext} from '../../context/ThemeProvider'

import {
  Cancelbutton,
  Confirmbutton,
  LogoutButton,
  Profileimg,
  HeaderContainer,
} from './StyledComponent'

class Header extends Component {
  onClickConfirmButton = () => {
    Cookies.remove('jwt_token')
    const {history} = this.props
    history.replace('/login')
  }

  render() {
    return (
      <ThemeContext.Consumer>
        {value => {
          const {isDarkMode, toggleTheme} = value
          const onToggleTheme = () => {
            toggleTheme()
          }
          const websiteLogo = isDarkMode
            ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
            : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'

          return (
            <HeaderContainer>
              <ul>
                <li>
                  <Link to="/">
                    <img src={websiteLogo} alt="website logo" />
                  </Link>
                </li>
              </ul>
              <div>
                <button
                  type="button"
                  onClick={onToggleTheme}
                  data-testid="theme"
                >
                  <FaLightbulb />
                </button>
                <Profileimg
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
                  alt="profile"
                />

                <Popup
                  modal
                  trigger={
                    <LogoutButton type="button" className="trigger-button">
                      Logout
                    </LogoutButton>
                  }
                >
                  {close => (
                    <>
                      <div>
                        <p>Are you sure, you want to logout?</p>
                      </div>
                      <Cancelbutton type="button" onClick={() => close()}>
                        Cancel
                      </Cancelbutton>
                      <Confirmbutton
                        type="button"
                        className="trigger-button"
                        onClick={this.onClickConfirmButton}
                      >
                        Confirm
                      </Confirmbutton>
                    </>
                  )}
                </Popup>
              </div>
            </HeaderContainer>
          )
        }}
      </ThemeContext.Consumer>
    )
  }
}
export default withRouter(Header)
