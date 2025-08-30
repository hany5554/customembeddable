document.addEventListener('DOMContentLoaded',function(){
    
    document.getElementById("addAttribute").addEventListener("click", addAttribute);
    document.getElementById('disconnectInteraction').addEventListener("click", updateInteractionState);
    window.addEventListener("message", function(event) {
	  //window.alert("got event from " + event.origin + "\nevent data: " + JSON.stringify(event.data));
	  try {
		  var message = JSON.parse(event.data);
		  if(message.type == "interactionSubscription"){
				document.getElementById("interactionSubscriptionPayload").value = event.data;
//                window.alert("got subscription event type: Interaction" + "\ncategory: " + message.data.category);
				console.log("got subscription event type: Interaction \ncategory: ", message.data.category, "\ninteraction: ", JSON.stringify(message.data.interaction));
				if (message.data.interaction.new)
				{					
					document.getElementById("callStatus").style = "color:green";					
					document.getElementById("callStatus").innerHTML = "Call Active";					
					document.getElementById("interactionID").innerHTML = message.data.interaction.new.id;					
					document.getElementById("customerAttributes").innerHTML = JSON.stringify(message.data.interaction.new.attributes);	
					// auto push the interaction ID into the set attributes panel for easier changing.
					var newAttrMsg = "{\"interactionId\":\""+message.data.interaction.new.id+"\",\"attributes\": {\"UD_SECURITY_STATUS\": \"5\"}}";
					document.getElementById("attributePayload").innerHTML = newAttrMsg;	
				}
		  }
	  } catch {
	    window.alert("JSON parse error in addEventListener");
	  }
	     }); 
		 

    function updateInteractionState(event) {
		var lastInteractionPayload;
		try {
			lastInteractionPayload = JSON.parse(document.getElementById("interactionSubscriptionPayload").value);
		} catch {
			console.log('failed to parse interactionSubscriptionPayload.value to JSON object in updateInteractionState, value: ', document.getElementById("interactionSubscriptionPayload").value);
		}
        console.log('process interaction state change v3, interactionSubscriptionPayload.value: ', lastInteractionPayload);
        var interactionId;
        if (lastInteractionPayload.data.interaction.old){
            interactionId = lastInteractionPayload.data.interaction.old.id;
        }else {
            interactionId = lastInteractionPayload.data.interaction.id;
        }
		console.log('parsed interactionId: ', interactionId);

        let payload = {
            action: event.target.outerText,
            id: interactionId
        };
        document.getElementById("softphone").contentWindow.postMessage(JSON.stringify({
            type: 'updateInteractionState',
            data: payload
        }), "*");
    }
})