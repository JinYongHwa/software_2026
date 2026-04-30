import { createStore } from 'vuex'

export default createStore({
  state: {  //전역적으로 사용할 변수 선언하는곳
    isLogin:null, //로그인 여부
    loginUser:null, //로그인한 사용자 정보
  },
  mutations: {  //state의 값을 변경하는 함수를 선언하는곳
    setLoginUser(state,userInfo){ //여기서 첫번째 파라미터는 무조건 state
      if(userInfo){ //사용자가 로그인 되어있으면
        state.isLogin = true; //로그인 여부 true
        state.loginUser = userInfo; //로그인한 사용자 정보 저장
      }
      else{   //로그인된정보가 없으면
        state.isLogin = false;
      }
    },
    logout(state){  //로그아웃 처리
      state.isLogin = false;
      state.loginUser = null;
    }
  }
  
})
