import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ConfigProvider, theme, App as AntdApp } from 'antd';
import { AppRoute } from './../const';
import Page404 from '../../pages/Page404/Page404.tsx'
import Login from '../../pages/Login/Login.tsx'

import './App.css'

function App() {
  return (
    <ConfigProvider
      theme={{
        algorithm: theme.darkAlgorithm,
      }}
    >
      <AntdApp style={{height: "100%"}}>
        <BrowserRouter>
          <Routes>
            <Route path={AppRoute.main}>
              <Route index />
            </Route>
            <Route path={AppRoute.login} element={ <Login /> } />
            <Route path='*' element={ <Page404 /> } />
          </Routes>
        </BrowserRouter>
      </AntdApp>
    </ConfigProvider>
  )
}

export default App;
