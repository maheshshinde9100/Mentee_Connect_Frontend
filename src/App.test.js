import React,{act} from 'react';
import {render,screen,fireEvent,waitFor} from '@testing-library/react';
import Study from './components/Study';
import Work from './pages/student/Work';
import Messages from './pages/Messages';
import api from './services/api';
import {useAuth} from './contexts/AuthContext';
import {createSignalingClient} from './services/signalingClient';

jest.mock('./services/api',()=>({get:jest.fn(),post:jest.fn(),patch:jest.fn()}));
jest.mock('./contexts/AuthContext',()=>({useAuth:jest.fn()}));
jest.mock('./context/CallContext',()=>({useCall:()=>({connected:true})}));
beforeEach(()=>{
  useAuth.mockReturnValue({user:{id:'me',role:'STUDENT'}});
  Element.prototype.scrollIntoView=jest.fn();
});
afterEach(()=>{jest.clearAllMocks()});

test('student asks a grounded question and sees the returned source',async()=>{
  api.post.mockResolvedValue({data:{text:'Use a queue.',sources:['Graphs §1']}});
  render(<Study/>);
  fireEvent.change(screen.getByRole('textbox'),{target:{value:'Breadth first?'}});
  fireEvent.click(screen.getByRole('button',{name:'Ask'}));
  expect(await screen.findByText('Graphs §1')).toBeInTheDocument();
  expect(api.post.mock.calls[0][0]).toBe('/study/ask');
});
test('admin receives only transcript tools',()=>{
  useAuth.mockReturnValue({user:{role:'ADMIN'}});
  render(<Study/>);
  expect(screen.getByText('Draft notes')).toBeInTheDocument();
  expect(screen.queryByText('Find a mentor')).toBeNull();
});
test('mentor can see published material',async()=>{
  useAuth.mockReturnValue({user:{role:'MENTOR'}});
  api.get.mockResolvedValue({data:[{id:'1',title:'Sorting',sections:2}]});
  render(<Study/>);
  expect(await screen.findByText(/Sorting/)).toBeInTheDocument();
});
test('students update only task status',async()=>{
  api.get.mockResolvedValue({data:{tasks:[{id:'a',status:'ASSIGNED',title:'Practice'}],attendance:[],updates:[]}});
  api.patch.mockResolvedValue({});
  render(<Work/>);
  const button=await screen.findByText('Mark complete');
  await act(async()=>{fireEvent.click(button)});
  await waitFor(()=>expect(api.patch).toHaveBeenCalledWith('/work/tasks/a',{status:'COMPLETED'}));
});
test('direct messages are addressed to the selected contact',async()=>{
  api.get.mockImplementation(async url=>({data:url==='/messages'?[{id:'mentor',name:'Alex',role:'MENTOR'}]:[]}));
  api.post.mockResolvedValue({data:{id:'1',text:'hello',sender:'me',sentAt:new Date().toISOString()}});
  render(<Messages/>);
  fireEvent.click(await screen.findByText('Alex'));
  fireEvent.change(screen.getByLabelText('Message'),{target:{value:'hello'}});
  await act(async()=>{fireEvent.click(screen.getByLabelText('Send'))});
  expect(await screen.findByText('hello')).toBeInTheDocument();
  expect(api.post).toHaveBeenCalledWith('/messages/mentor',{text:'hello'});
});
test('sockets authenticate before sending offers without leaking a token in the URL',()=>{
  const real=global.WebSocket;
  try{
    global.WebSocket=class {static OPEN=1;readyState=1;send=jest.fn();constructor(url){this.url=url}};
    localStorage.setItem('token','test-only');
    const client=createSignalingClient('me',jest.fn(),jest.fn(),jest.fn());
    expect(client.ws.url).not.toContain('test-only');
    client.ws.onopen();
    expect(client.ready).toBe(false);
    client.ws.onmessage({data:'{"type":"authenticated"}'});
    expect(client.ready).toBe(true);
  }finally{global.WebSocket=real;localStorage.clear()}
});

