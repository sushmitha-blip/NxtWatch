import React, {Component} from 'react'

const SavedVideosContext = React.createContext({
  savedVideos: [],
  addSaveVideo: () => {},
  removeSaveVideo: () => {},
})

class SavedVideosProvider extends Component {
  state = {
    savedVideos: [],
  }

  addSaveVideo = video => {
    this.setState(prev => {
      const isVideoSavedAlready = prev.savedVideos.some(v => v.id === video.id)
      if (isVideoSavedAlready) {
        return {
          savedVideos: prev.savedVideos.filter(v => v.id !== video.id),
        }
      }

      return {
        savedVideos: [...prev.savedVideos, video],
      }
    })
  }

  removeSaveVideo = videoId => {
    this.setState(prev => ({
      savedVideos: prev.savedVideos.filter(v => v.id !== videoId),
    }))
  }

  render() {
    const {children} = this.props
    const {savedVideos} = this.state

    return (
      <SavedVideosContext.Provider
        value={{
          savedVideos,
          addSaveVideo: this.addSaveVideo,
          removeSaveVideo: this.removeSaveVideo,
        }}
      >
        {children}
      </SavedVideosContext.Provider>
    )
  }
}

export {SavedVideosProvider, SavedVideosContext}
