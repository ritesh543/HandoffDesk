import json
from pathlib import Path

import pytest
from gltest.direct import VMContext, create_address, deploy_contract


SOURCE = Path(__file__).resolve().parents[1] / "contracts/handoff_desk.py"
TITLE = "Poster handoff"
A = "Include exact print dimensions and their unit."
B = "Name two distinct final file formats."
CLAIM = "Artboard: 210 x 297 mm. Final files: PDF and PNG."


@pytest.fixture
def env():
    vm = VMContext()
    vm.check_pickling = True
    vm.sender = create_address("brief author")
    with vm.activate():
        yield vm, deploy_contract(SOURCE, vm, sdk_version="v0.2.16")


def mock(vm, text):
    vm.clear_mocks()
    vm.mock_llm("HandoffDesk rubric", json.dumps(text))


def test_brief_identity_and_contributor_receipt(env):
    vm, app = env
    brief_id = app.create_brief(TITLE, A, B)
    assert app.create_brief(" " + TITLE, A, B) == brief_id
    assert app.create_brief(TITLE, A, B + " Include extensions.") != brief_id
    mock(vm, '{"b":"MET","a":"MET"}')
    with vm.prank(create_address("contributor")):
        receipt_id = app.review_handoff(brief_id, CLAIM)
        assert vm.run_validator()
        record = json.loads(app.get_review(receipt_id))
        assert record["results"] == ["MET", "MET"]
        assert record["verdict"] == "READY"
        assert record["brief_id"] == brief_id
        assert record["submitter"] != json.loads(app.get_brief(brief_id))["author"]
        mock(vm, '{"a":"MISSING","b":"MET"}')
        assert not vm.run_validator()
        vm.clear_mocks()
        assert app.review_handoff(brief_id, CLAIM) == receipt_id


def test_partial_handoff_requires_revision(env):
    vm, app = env
    brief = app.create_brief(TITLE, A, B)
    mock(vm, '{"a":"MET","b":"MISSING"}')
    key = app.review_handoff(brief, "Final poster size: 210 x 297 mm.\nFiles are ready.")
    record = json.loads(app.get_review(key))
    assert record["verdict"] == "REVISION_REQUIRED"
    assert len(record["brief_sha256"]) == 64


@pytest.mark.parametrize("invalid", ['[["a","MET"],["b","MET"]]', '{"a":"MET","a":"MISSING"}'])
def test_malformed_model_response_reverts(env, invalid):
    vm, app = env
    brief = app.create_brief(TITLE, A, B)
    mock(vm, invalid)
    with vm.expect_revert("checklist review"):
        app.review_handoff(brief, CLAIM)
    assert app.get_review("missing") == "null"


def test_unknown_brief_and_duplicate_criteria_are_rejected(env):
    _, app = env
    with pytest.raises(Exception, match="brief does not exist"):
        app.review_handoff("missing", CLAIM)
    with pytest.raises(Exception, match="distinct"):
        app.create_brief(TITLE, A, A.swapcase())
