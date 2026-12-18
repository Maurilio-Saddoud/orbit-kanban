import os,sys
from pathlib import Path
from fastapi import FastAPI
from fastapi.testclient import TestClient
from dashboard.plugin_api import router, kb, native
app=FastAPI()
app.include_router(router,prefix="/api/plugins/orbit-kanban")
test=TestClient(app,base_url="http://testserver/api/plugins/orbit-kanban/")
def post(url,code=200,**kwargs):
    r=test.post(url+"?board=default",json=kwargs)
    assert r.status_code==code,(r.status_code,r.text)
    return r.json()
def get(url):
    r=test.get(url+"?board=default")
    assert r.is_success,r.text
    return r.json()
def move(t,dest,code=200,**kwargs):
    return post("issues/"+t["id"]+"/move",code,revision=t["revision"],status=dest,**kwargs)
def new(title,**kwargs):
    return post("issues",title=title,**kwargs)
def proj(name,color):
    return post("projects",name=name,color=color)["id"]
assert not get("workspace")["tasks"]
if "--preview" in sys.argv:
    from preview import seed
    seed(new,proj,move,post)
    import uvicorn
    from fastapi.staticfiles import StaticFiles
    app.mount("/",StaticFiles(directory=".test",html=True))
    uvicorn.run(app,host="127.0.0.1",port=5389,log_level="warning")
else:
    pid=proj("Mobile","#78afff")
    p=proj("Launch","#ff6677")
    a=new("Test",project_id=pid,assignee="default")
    b=new("Next",parents=[a["id"]],status="ready")
    assert b["status"]=="todo" and a["status"]=="triage"
    assert a["project_id"]==pid and a["assignee"]=="default"
    url="issues/"+a["id"]
    assert get(url)["title"]=="Test"
    post(url+"/comments",body="hello")
    assert get(url)["comments"][0]["body"]=="hello"
    edit=dict(title="Changed",revision=a["revision"],body="keep",priority=3,project_id=p)
    a=post(url,**edit)
    post(url,409,**edit)
    assert a["project_id"]==p and not a["assignee"]
    a=move(a,"ready")
    assert a["status"]=="ready"
    a=move(a,"blocked",note="Waiting on files")
    assert a["status"]=="blocked"
    a=move(a,"ready")
    move(a,"done",409)
    a=move(a,"review",note="Check",reviewer="default")
    assert a["status"]=="review"
    a=move(a,"done",note="Good")
    assert a["status"]=="done"
    assert get("issues/"+b["id"])["status"]=="ready"
    c=new("Dependent")
    post("issues/"+c["id"]+"/links",parent=b["id"])
    assert move(c,"ready")["status"]=="todo"
    post("issues",409,title="X",assignee="missing")
    assert test.get("workspace?board=missing").status_code==404
    with native._board_conn("default") as (_,conn):
        kb.claim_task(conn,b["id"])
    running=get("issues/"+b["id"])
    assert running["status"]=="running"
    move(running,"done",409,note="Should refuse")
    post("issues/"+b["id"],409,title="No",revision=running["revision"])
    with native._board_conn("default") as (_,conn):
        path=os.environ["HERMES_HOME"]
        tid=kb.create_task(conn,title="Directory task",workspace_kind="dir",workspace_path=path,triage=True)
        url="issues/"+tid
        original=get(url)
        updated=post(url,title=original["title"],revision=original["revision"],project_id=p)
        assert updated["project_id"]==p and get(url)["workspace_path"]==path
    print("Hermes integration passed")
