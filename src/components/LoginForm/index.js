import {Component} from 'react'

import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'
import {ThemeContext} from '../../context/ThemeProvider'

import {LoginCon, Input, SubmitButton, FormCon, ErrorMessage} from './StyledComponent'

class LoginForm extends Component {
  state = {
    userName: '',
    password: '',
    showPassword: false,
    showSubmitError: false,
    errorMsg: '',
  }

  onchangeUserName = event => {
    this.setState({userName: event.target.value})
  }

  onchangePassword = event => {
    this.setState({password: event.target.value})
  }

  onchangeShowPassword = () => {
    this.setState(prevState => ({showPassword: !prevState.showPassword}))
  }

  onSubmitSuccess = jwtToken => {
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    const {history} = this.props
    history.replace('/')
  }

  onSubmitFailure = errorMsg => {
    this.setState({showSubmitError: true, errorMsg})
  }

  onSubmitForm = async event => {
    event.preventDefault()
    const {userName, password} = this.state
    const userDetails = {userName, password}
    const apiUrl = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(apiUrl, options)
    const data = await response.json()
    if (response.ok === true) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.onSubmitFailure(data.error_msg)
    }
  }

  renderPasswordField = () => {
    const {password, showPassword} = this.state
    return (
      <>
        <label htmlFor="password">PASSWORD</label>
        <Input
          type={showPassword ? 'text' : 'password'}
          id="password"
          value={password}
          placeholder="Password"
          onChange={this.onchangePassword}
        />
      </>
    )
  }

  renderUserNameField = () => {
    const {userName} = this.state
    return (
      <>
        <label htmlFor="username">USERNAME</label>
        <Input
          type="text"
          id="username"
          value={userName}
          placeholder="Username"
          onChange={this.onchangeUserName}
        />
      </>
    )
  }

  render() {
    const {showSubmitError, errorMsg, showPassword} = this.state
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }
    return (
      <ThemeContext.Consumer>
        {({isDarkMode}) => (
          <LoginCon isDark={isDarkMode}>
            <img
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
              alt="website logo"
            />
            <FormCon onSubmit={this.onSubmitForm} isDark={isDarkMode}>
              <div>{this.renderUserNameField()}</div>
              <div>{this.renderPasswordField()}</div>
              <div>
                <Input
                  type="checkbox"
                  checked={showPassword}
                  id="showpassword"
                  onChange={this.onchangeShowPassword}
                />
                <label htmlFor="showpassword">Show Password</label>
              </div>
              <SubmitButton type="submit" isDark={isDarkMode}>
                Login
              </SubmitButton>
              {showSubmitError && <ErrorMessage>{errorMsg}</ErrorMessage>}
            </FormCon>
          </LoginCon>
        )}
      </ThemeContext.Consumer>
    )
  }
}
export default LoginForm
