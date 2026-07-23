from unittest.mock import Mock, patch

import scrum_client


@patch("scrum_client.requests.post")
def test_get_scrum_tasks_data_uses_batch(
    mock_post: Mock,
):
    mock_response = Mock()
    mock_response.raise_for_status.return_value = None
    mock_response.json.return_value = {
        "result": {
            "result": {
                "task_100": {
                    "entityId": 10,
                    "epicId": 2,
                    "storyPoints": 3,
                },
                "task_101": {
                    "entityId": 8,
                    "epicId": 0,
                    "storyPoints": "",
                },
            },
            "result_error": {},
        }
    }

    mock_post.return_value = mock_response

    result = scrum_client.get_scrum_tasks_data(
        [
            {"ID": "100"},
            {"ID": "101"},
        ]
    )

    assert result == {
        "100": {
            "entityId": 10,
            "epicId": 2,
            "storyPoints": 3,
        },
        "101": {
            "entityId": 8,
            "epicId": 0,
            "storyPoints": "",
        },
    }

    assert mock_post.call_count == 1

    called_url = mock_post.call_args.args[0]
    called_json = mock_post.call_args.kwargs["json"]

    assert called_url.endswith("/batch.json")
    assert called_json["halt"] == 0
    assert len(called_json["cmd"]) == 2

@patch("scrum_client.requests.post")
def test_get_scrum_tasks_data_splits_batches_of_50(
    mock_post: Mock,
):
    mock_response = Mock()
    mock_response.raise_for_status.return_value = None
    mock_response.json.return_value = {
        "result": {
            "result": {},
            "result_error": {},
        }
    }

    mock_post.return_value = mock_response

    tasks = [
        {"ID": str(task_id)}
        for task_id in range(1, 102)
    ]

    result = scrum_client.get_scrum_tasks_data(
        tasks
    )

    assert len(result) == 101
    assert mock_post.call_count == 3